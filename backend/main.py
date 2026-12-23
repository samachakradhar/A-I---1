import os
import sys
import time
import json
from typing import List, Optional, Generator, Any, Dict
from pathlib import Path

# Ensure UTF-8 output on Windows terminal
if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, RedirectResponse, StreamingResponse, Response
from pydantic import BaseModel, Field
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry
from dotenv import load_dotenv

# Load environment variables from backend/.env first, then cwd .env
BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent
env_path = BASE_DIR / ".env"
load_dotenv(dotenv_path=env_path)
load_dotenv()

app = FastAPI(
    title="QIS College AI Assistant API",
    description="High-capacity backend service with SSE streaming, dynamic key management, dual Gemini/OpenRouter engine, and live intel proxy",
    version="2.1.0"
)

# Restrict CORS to local development origins (credentials disallowed with wildcard)
DEFAULT_CORS_ORIGINS = [
    "http://localhost:8000",
    "http://127.0.0.1:8000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]
extra_origins = [o.strip() for o in os.getenv("CORS_ORIGINS", "").split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=DEFAULT_CORS_ORIGINS + extra_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

FRONTEND_DIR = PROJECT_ROOT / "frontend"
if FRONTEND_DIR.exists():
    css_dir = FRONTEND_DIR / "css"
    js_dir = FRONTEND_DIR / "js"
    assets_dir = FRONTEND_DIR / "assets"
    if css_dir.exists():
        app.mount("/css", StaticFiles(directory=str(css_dir)), name="css")
    if js_dir.exists():
        app.mount("/js", StaticFiles(directory=str(js_dir)), name="js")
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

# Verified live OpenRouter free models (benchmarked low-latency order)
VERIFIED_DEFAULT_MODEL = "nvidia/nemotron-3.5-lightning:free"
VISION_MODELS = [
    "nvidia/nemotron-3.5-super-vl:free",
    "google/gemma-4-26b-a4b-it:free",
    "google/gemma-4-31b-it:free",
]
FAST_FALLBACK_MODELS = [
    "nvidia/nemotron-3.5-lightning:free",
    "nvidia/nemotron-3.5-super-vl:free",
    "nvidia/nemotron-3-ultra-550b-a55b:free",
    "google/gemma-4-26b-a4b-it:free",
    "google/gemma-4-31b-it:free",
    "recursive/flint-v1.1:free",
]
# Models that support OpenRouter reasoning: {"enabled": false} for instant responses
REASONING_DISABLE_PREFIXES = (
    "nvidia/nemotron-3.5-",
    "nvidia/nemotron-3-ultra-",
)
LEGACY_BROKEN_MODELS = {
    "liquid/lfm-2.5-2.6b:free",
    "poolside/laguna-s-2.1:free",
    "cohere/north-mini-code:free",
    "dots-studio/dots-3-note-preview:free",
    "nex-agi/nex-n2.5-mini:free",
    "qwen/qwen3.8-27b:free",
}


def detect_provider(key: str) -> str:
    if key and key.startswith("AIzaSy"):
        return "gemini"
    return "openrouter"


def _sanitize_model(model: Optional[str], provider: str) -> str:
    candidate = (model or "").strip()
    if not candidate or candidate in LEGACY_BROKEN_MODELS:
        return "gemini-2.0-flash" if provider == "gemini" else VERIFIED_DEFAULT_MODEL
    return candidate


def _load_initial_config() -> Dict[str, str]:
    configured_provider = os.getenv("ACTIVE_PROVIDER", "").strip().lower()
    openrouter_key = os.getenv("OPENROUTER_API_KEY", "").strip()
    gemini_key = os.getenv("GEMINI_API_KEY", "").strip()

    if configured_provider == "gemini" and gemini_key:
        provider, api_key = "gemini", gemini_key
    elif configured_provider == "openrouter" and openrouter_key:
        provider, api_key = "openrouter", openrouter_key
    elif openrouter_key and "your_" not in openrouter_key:
        provider, api_key = detect_provider(openrouter_key), openrouter_key
    elif gemini_key and "your_" not in gemini_key:
        provider, api_key = "gemini", gemini_key
    else:
        provider, api_key = "openrouter", ""

    model = _sanitize_model(os.getenv("DEFAULT_MODEL"), provider)
    if provider == "gemini" and "gemini" not in model.lower():
        model = "gemini-2.0-flash"

    return {
        "api_key": api_key,
        "default_model": model,
        "provider": provider,
    }


def _load_fallback_models() -> List[str]:
    env_fb = [m.strip() for m in os.getenv("FALLBACK_MODELS", "").split(",") if m.strip()]
    cleaned = [m for m in env_fb if m not in LEGACY_BROKEN_MODELS]
    for m in FAST_FALLBACK_MODELS:
        if m not in cleaned:
            cleaned.append(m)
    return cleaned


ACTIVE_CONFIG = _load_initial_config()
ACTIVE_FALLBACK_MODELS = _load_fallback_models()

# High-capacity connection-pooled HTTP session (do not auto-retry 5xx on POST chat calls unnecessarily)
http_session = requests.Session()
retries = Retry(total=1, backoff_factor=0.25, status_forcelist=[502, 503, 504], allowed_methods=["GET"])
adapter = HTTPAdapter(pool_connections=50, pool_maxsize=100, max_retries=retries)
http_session.mount("https://", adapter)
http_session.mount("http://", adapter)


class ChatMessage(BaseModel):
    role: str
    content: Any


class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    model: Optional[str] = None
    temperature: Optional[float] = Field(default=0.6, ge=0.0, le=2.0)
    stream: Optional[bool] = False


class UpdateKeyRequest(BaseModel):
    api_key: str
    model: Optional[str] = None
    provider: Optional[str] = None


class TestKeyRequest(BaseModel):
    api_key: str
    model: Optional[str] = None
    provider: Optional[str] = None


try:
    from backend.live_intel import build_realtime_intel
except ImportError:
    try:
        from live_intel import build_realtime_intel
    except ImportError:
        build_realtime_intel = None

UNIVERSAL_SYSTEM_PROMPT = """You are 'QIS AI', an ultra-intelligent, lightning-fast, and warm AI companion created by Chakri.
You possess complete knowledge about:
1. EVERYTHING IN THE WORLD: General Knowledge, Science, Technology, Modern Coding & Debugging, Mathematics, World History, Geography, Current Affairs, Literature, Reasoning, and Life Skills.
2. QIS COLLEGE OF ENGINEERING AND TECHNOLOGY (QISCET Autonomous):
   - Location: Vengamukkapalem, Pondur Road, Ongole, Prakasam Dist, Andhra Pradesh - 523272.
   - Accreditations: NAAC A+ Grade, NBA Accredited, Autonomous under JNTUK.
   - Code: EAMCET / EAPCET Code: QISE (also registered as QISC).
   - Chairman: Sri Nidamanuri Nageswara Rao; Principal: Dr. Y.V. Hanumantha Rao.
   - B.Tech Branches: CSE, AI&ML, Data Science, Cyber Security & IoT, IT, ECE, EEE, Mech, Civil.
   - M.Tech, MBA, MCA, BCA and Polytechnic Diploma courses.
   - Fees: B.Tech ~₹43,000 - ₹52,000/yr (JVD reimbursement eligible), M.Tech ~₹50,000/yr, MBA/MCA ~₹35,000 - ₹48,000/yr, Hostel ~₹75,000/yr + ₹5,000 refundable deposit.
   - Placements: 824+ offers, Highest 10 LPA (on-campus DAZN), Average 4.5-5.5 LPA. Recruiters: TCS, Infosys, Wipro, Cognizant, Tech Mahindra, BYD Auto, DAZN.
   - Contact: +91 92464 19542 / +91 92464 19543 | principal@qiscet.edu.in | https://www.qiscet.edu.in.
Provide concise, direct, helpful, and fast answers. If asked in Telugu or Tenglish, reply in simple, friendly conversational Telugu. Always give complete, production-ready code when asked about programming."""


def mask_key(k: str) -> str:
    if not k:
        return ""
    if len(k) <= 10:
        return k[:3] + "..." + k[-2:]
    return k[:8] + "..." + k[-4:]


def _is_loopback_client(request: Request) -> bool:
    host = request.client.host if request.client else ""
    return host in ("127.0.0.1", "::1", "localhost", "testclient")


def _extract_last_user_text(messages_payload: List[Dict[str, Any]]) -> str:
    for m in reversed(messages_payload):
        if m.get("role") != "user":
            continue
        content = m.get("content")
        if isinstance(content, str):
            return content
        if isinstance(content, list):
            for part in content:
                if isinstance(part, dict) and part.get("type") == "text" and part.get("text"):
                    return str(part["text"])
    return ""


def _has_image_payload(messages_payload: List[Dict[str, Any]]) -> bool:
    for m in messages_payload:
        content = m.get("content")
        if isinstance(content, list):
            if any(isinstance(part, dict) and part.get("type") == "image_url" for part in content):
                return True
    return False


def _prepare_messages(messages_payload: List[Dict[str, Any]], user_query: str) -> List[Dict[str, Any]]:
    """Ensures exactly one leading system message (no duplicates) with optional live intel."""
    prepared = [dict(m) for m in messages_payload if m.get("content") is not None]
    has_system = any(m.get("role") == "system" for m in prepared)
    if not has_system:
        prepared.insert(0, {"role": "system", "content": UNIVERSAL_SYSTEM_PROMPT})

    if build_realtime_intel and user_query:
        try:
            intel = build_realtime_intel(user_query)
            if intel and (intel.get("wiki_knowledge") or intel.get("headlines") or intel.get("tech_trends")):
                sys_msg = next((m for m in prepared if m.get("role") == "system"), None)
                if sys_msg and isinstance(sys_msg.get("content"), str):
                    sys_msg["content"] += f"\n\n[LIVE INTEL CONTEXT]\n{intel['context_text']}"
        except Exception:
            pass

    return prepared


def _build_openrouter_candidates(requested_model: Optional[str], has_image: bool) -> List[str]:
    candidates: List[str] = []
    if has_image:
        if requested_model and requested_model in VISION_MODELS:
            candidates.append(requested_model)
        for vm in VISION_MODELS:
            if vm not in candidates:
                candidates.append(vm)
        return candidates

    for raw in [requested_model, ACTIVE_CONFIG["default_model"]] + ACTIVE_FALLBACK_MODELS:
        m = (raw or "").strip()
        if not m or m in LEGACY_BROKEN_MODELS or "gemini-2.0-flash" == m or "gemini-1.5-flash" == m:
            continue
        if m not in candidates:
            candidates.append(m)
    return candidates


def _openrouter_payload(model: str, messages: List[Dict[str, Any]], temperature: float, stream: bool, disable_reasoning: bool = True) -> Dict[str, Any]:
    payload: Dict[str, Any] = {
        "model": model,
        "messages": messages,
        "temperature": temperature,
        "max_tokens": 2048,
        "stream": stream,
    }
    if disable_reasoning and model.startswith(REASONING_DISABLE_PREFIXES):
        payload["reasoning"] = {"enabled": False}
    return payload


def _parse_data_url(url: str) -> Optional[Dict[str, str]]:
    """Extracts mime_type and base64 data from a data:image/...;base64,... URL."""
    if not url.startswith("data:") or ";base64," not in url:
        return None
    header, b64 = url.split(",", 1)
    mime = header[5:].split(";", 1)[0] or "image/png"
    return {"mime_type": mime, "data": b64}


def _to_gemini_payload(messages: List[Dict[str, Any]], temperature: float) -> Dict[str, Any]:
    system_parts: List[str] = []
    contents: List[Dict[str, Any]] = []
    for msg in messages:
        role = msg.get("role", "user")
        content = msg.get("content", "")
        if role == "system":
            if isinstance(content, str) and content.strip():
                system_parts.append(content)
            continue

        gemini_role = "user" if role == "user" else "model"
        parts: List[Dict[str, Any]] = []
        if isinstance(content, str):
            parts.append({"text": content})
        elif isinstance(content, list):
            for item in content:
                if not isinstance(item, dict):
                    continue
                if item.get("type") == "text" and item.get("text"):
                    parts.append({"text": str(item["text"])})
                elif item.get("type") == "image_url":
                    img_url = (item.get("image_url") or {}).get("url", "")
                    parsed = _parse_data_url(img_url)
                    if parsed:
                        parts.append({"inline_data": parsed})
        else:
            parts.append({"text": json.dumps(content)})

        if parts:
            if contents and contents[-1]["role"] == gemini_role:
                contents[-1]["parts"].extend(parts)
            else:
                contents.append({"role": gemini_role, "parts": parts})

    # Gemini requires conversations to start with a 'user' turn (drop leading assistant greeting)
    while contents and contents[0]["role"] != "user":
        contents.pop(0)

    return {
        "contents": contents,
        "systemInstruction": {"parts": [{"text": "\n\n".join(system_parts) or UNIVERSAL_SYSTEM_PROMPT}]},
        "generationConfig": {"temperature": temperature, "maxOutputTokens": 2048},
    }


def _write_nonsecret_env_js(model: str) -> None:
    """Syncs only non-secret runtime defaults to frontend/js/env.js (never writes API keys!)."""
    env_js_path = FRONTEND_DIR / "js" / "env.js"
    if not env_js_path.parent.exists():
        return
    js_content = f"""// Runtime Configuration (Non-secret defaults only; API keys stay on backend)
window.QIS_ENV = {{
    DEFAULT_MODEL: {json.dumps(model)},
    FALLBACK_MODELS: {json.dumps(ACTIVE_FALLBACK_MODELS[:4])},
    BACKEND_URL: "http://localhost:{os.getenv('PORT', '8000')}"
}};
"""
    with open(env_js_path, "w", encoding="utf-8") as f:
        f.write(js_content)


def _update_env_file(provider: str, new_key: str, model: str) -> None:
    key_var = "GEMINI_API_KEY" if provider == "gemini" else "OPENROUTER_API_KEY"
    updates = {
        "ACTIVE_PROVIDER": provider,
        key_var: new_key,
        "DEFAULT_MODEL": model,
        "FALLBACK_MODELS": ",".join(ACTIVE_FALLBACK_MODELS[:4]),
    }

    lines: List[str] = []
    if env_path.exists():
        with open(env_path, "r", encoding="utf-8") as f:
            lines = f.readlines()

    seen = set()
    new_lines: List[str] = []
    for line in lines:
        matched = False
        for k, v in updates.items():
            if line.startswith(f"{k}="):
                new_lines.append(f"{k}={v}\n")
                seen.add(k)
                matched = True
                break
        if not matched:
            new_lines.append(line)

    for k, v in updates.items():
        if k not in seen:
            if new_lines and not new_lines[-1].endswith("\n"):
                new_lines[-1] += "\n"
            new_lines.append(f"{k}={v}\n")

    with open(env_path, "w", encoding="utf-8") as f:
        f.writelines(new_lines)


# --- ROUTES ---
@app.get("/")
def read_root():
    portal_file = FRONTEND_DIR / "portal.html"
    if portal_file.exists():
        return FileResponse(str(portal_file))
    return {
        "status": "online",
        "service": "QIS College AI Assistant High-Capacity Backend",
        "version": "2.1.0",
        "docs_url": "/docs"
    }


@app.get("/portal")
@app.get("/portal.html")
def get_portal():
    portal_file = FRONTEND_DIR / "portal.html"
    if portal_file.exists():
        return FileResponse(str(portal_file))
    return RedirectResponse(url="/")


@app.get("/about")
@app.get("/about.html")
def get_about():
    about_file = FRONTEND_DIR / "about.html"
    if about_file.exists():
        return FileResponse(str(about_file))
    return RedirectResponse(url="/")


@app.get("/favicon.ico", include_in_schema=False)
def favicon():
    return Response(status_code=204)


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "capacity": "high",
        "server_time": time.strftime("%Y-%m-%d %H:%M:%S"),
        "key_configured": bool(ACTIVE_CONFIG["api_key"]),
        "provider": ACTIVE_CONFIG["provider"],
        "model": ACTIVE_CONFIG["default_model"]
    }


@app.get("/api/key-status")
def get_key_status():
    key = ACTIVE_CONFIG["api_key"]
    return {
        "configured": bool(key),
        "masked_key": mask_key(key),
        "provider": ACTIVE_CONFIG["provider"],
        "model": ACTIVE_CONFIG["default_model"],
        "fallback_models": ACTIVE_FALLBACK_MODELS
    }


@app.post("/api/test-key")
def test_key_latency(req: TestKeyRequest):
    key = req.api_key.strip() or ACTIVE_CONFIG["api_key"]
    if not key:
        return {"connected": False, "message": "API key cannot be empty", "latency_ms": None}

    provider = req.provider or detect_provider(key)
    start_t = time.perf_counter()

    if provider == "gemini":
        model = _sanitize_model(req.model, "gemini")
        if "gemini" not in model.lower():
            model = "gemini-2.0-flash"
        test_url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
        try:
            r = http_session.post(
                test_url,
                json={"contents": [{"parts": [{"text": "Hi"}]}]},
                timeout=8
            )
            lat = round((time.perf_counter() - start_t) * 1000, 1)
            if r.status_code == 200:
                return {
                    "connected": True,
                    "provider": "gemini",
                    "model": model,
                    "latency_ms": lat,
                    "message": f"Connected to Google Gemini ({lat}ms)"
                }
            return {
                "connected": False,
                "provider": "gemini",
                "latency_ms": lat,
                "code": r.status_code,
                "message": r.text[:200]
            }
        except Exception as e:
            lat = round((time.perf_counter() - start_t) * 1000, 1)
            return {"connected": False, "latency_ms": lat, "message": str(e)}

    headers = {
        "Authorization": f"Bearer {key}",
        "HTTP-Referer": "https://qiscet.edu.in",
        "X-Title": "QIS AI Assistant"
    }
    try:
        r = http_session.get("https://openrouter.ai/api/v1/auth/key", headers=headers, timeout=8)
        lat = round((time.perf_counter() - start_t) * 1000, 1)
        if r.status_code == 200:
            data = r.json().get("data", {})
            return {
                "connected": True,
                "provider": "openrouter",
                "latency_ms": lat,
                "model": _sanitize_model(req.model or ACTIVE_CONFIG["default_model"], "openrouter"),
                "key_label": data.get("label", "active"),
                "message": f"Connected to OpenRouter ({lat}ms)"
            }
        return {
            "connected": False,
            "provider": "openrouter",
            "latency_ms": lat,
            "code": r.status_code,
            "message": r.text[:200]
        }
    except Exception as e:
        lat = round((time.perf_counter() - start_t) * 1000, 1)
        return {"connected": False, "latency_ms": lat, "message": str(e)}


@app.post("/api/update-key")
def update_api_key(req: UpdateKeyRequest, request: Request):
    if not _is_loopback_client(request):
        raise HTTPException(status_code=403, detail="API key updates are only allowed from localhost.")

    new_key = req.api_key.strip()
    if not new_key:
        # Allow model-only updates when a backend key is already configured
        if ACTIVE_CONFIG["api_key"] and req.model:
            new_key = ACTIVE_CONFIG["api_key"]
            provider = req.provider or ACTIVE_CONFIG["provider"]
        else:
            raise HTTPException(status_code=400, detail="API Key cannot be blank")
    else:
        provider = req.provider or detect_provider(new_key)

    model = _sanitize_model(req.model, provider)
    if provider == "gemini" and "gemini" not in model.lower():
        model = "gemini-2.0-flash"

    ACTIVE_CONFIG["api_key"] = new_key
    ACTIVE_CONFIG["provider"] = provider
    ACTIVE_CONFIG["default_model"] = model

    try:
        _update_env_file(provider, new_key, model)
    except Exception as e:
        print(f"Warning: could not write to .env: {e}")

    try:
        _write_nonsecret_env_js(model if provider == "openrouter" else VERIFIED_DEFAULT_MODEL)
    except Exception as e:
        print(f"Warning: could not write to env.js: {e}")

    return {
        "status": "success",
        "provider": provider,
        "model": model,
        "masked_key": mask_key(new_key),
        "message": "API key & model updated securely on backend!"
    }


@app.get("/api/ping")
@app.get("/api/test-connection")
def ping_service():
    test_req = TestKeyRequest(
        api_key=ACTIVE_CONFIG["api_key"],
        model=ACTIVE_CONFIG["default_model"],
        provider=ACTIVE_CONFIG["provider"]
    )
    return test_key_latency(test_req)


@app.get("/api/college-info")
def get_college_info():
    return {
        "name": "QIS College of Engineering and Technology (Autonomous)",
        "location": "Vengamukkapalem, Pondur Road, Ongole, Prakasam Dist, AP - 523272",
        "counseling_code": "QISE / QISC",
        "affiliation": "JNTU Kakinada (Autonomous)",
        "accreditation": "NAAC A+ Grade & NBA Accredited",
        "contacts": {
            "phone": "+91 92464 19542 / +91 92464 19543",
            "email": "principal@qiscet.edu.in",
            "website": "https://www.qiscet.edu.in"
        }
    }


@app.get("/api/courses")
def get_courses():
    return [
        {"id": "cse", "name": "Computer Science & Engineering", "intake": 240, "specializations": ["Software Engineering", "Cloud", "Full Stack"]},
        {"id": "cse-aiml", "name": "CSE - Artificial Intelligence & ML", "intake": 180, "specializations": ["Machine Learning", "Deep Learning", "NLP"]},
        {"id": "cse-ds", "name": "CSE - Data Science", "intake": 120, "specializations": ["Data Analytics", "Big Data", "Visualization"]},
        {"id": "cse-iot-cs", "name": "CSE - IoT & Cyber Security (with Blockchain)", "intake": 60, "specializations": ["IoT", "Cyber Security", "Blockchain"]},
        {"id": "it", "name": "Information Technology", "intake": 120, "specializations": ["Cloud Computing", "Full Stack"]},
        {"id": "ece", "name": "Electronics & Communication Engineering", "intake": 180, "specializations": ["VLSI Design", "Embedded Systems"]},
        {"id": "eee", "name": "Electrical & Electronics Engineering", "intake": 60, "specializations": ["Power Systems", "EV Tech"]},
        {"id": "mech", "name": "Mechanical Engineering", "intake": 60, "specializations": ["Robotics", "CAD/CAM"]},
        {"id": "civil", "name": "Civil Engineering", "intake": 60, "specializations": ["Structural Engg"]}
    ]


@app.get("/api/placements")
def get_placements():
    return {
        "highest_package": "10 LPA (On-campus DAZN)",
        "average_package": "4.5 - 5.5 LPA",
        "total_offers": "824+",
        "recruiter_firms": 28,
        "top_recruiters": ["TCS", "Infosys", "Wipro", "Cognizant", "Accenture", "Tech Mahindra", "Capgemini", "Virtusa", "BYD Auto"]
    }


@app.get("/api/intel")
def get_intel_feed(query: Optional[str] = None):
    if build_realtime_intel:
        return build_realtime_intel(query or "tech trends today", force_fetch=True)
    return {"status": "offline", "context_text": ""}


def generate_emergency_answer(user_query: str) -> str:
    """Zero-crash intelligent backup generator for QIS College & general queries."""
    q = (user_query or "").lower()
    if any(k in q for k in ["fee", "fees", "feezu", "రుసుము", "ఫీజు"]):
        return ("**QIS College Fee Structure:**\n"
                "- **B.Tech:** ~₹43,000 - ₹52,000 per annum (Full JVD Fee Reimbursement eligible for AP Govt students).\n"
                "- **M.Tech:** ~₹50,000 / year.\n"
                "- **MBA / MCA:** ~₹35,000 - ₹48,000 / year.\n"
                "- **Hostel:** ~₹75,000 / year (Mess + RO Water + Wi-Fi) with ₹5,000 refundable caution deposit.\n\n"
                "[Check Courses](query:What courses are offered at QIS?) | [Hostel Info](query:Tell me about QIS hostel facilities)")
    if any(k in q for k in ["placement", "package", "job", "recruiter", "ఉద్యోగాలు", "ప్లేస్‌మెంట్లు"]):
        return ("**QIS College Placement Highlights:**\n"
                "- **Highest Package:** 10 LPA (on-campus, DAZN).\n"
                "- **Average Package:** 4.5 - 5.5 LPA.\n"
                "- **Total Offers:** 824+ offers across 28+ recruiter firms.\n"
                "- **Top Recruiters:** Tech Mahindra (125), Surya Tech (97), BYD Auto (65), TCS, Infosys, Wipro, Cognizant, Capgemini, Accenture.\n\n"
                "[View Recruiters](query:Who are top recruiters at QIS?) | [Contact TPO](query:How to contact training and placement cell?)")
    if any(k in q for k in ["course", "branch", "btech", "intake", "కోర్సులు"]):
        return ("**Programs at QIS College of Engineering & Technology:**\n"
                "- **B.Tech (Autonomous):** CSE (240 seats), CSE-AI&ML (180 seats), CSE-Data Science (120), CSE-IoT & Cyber Security (60), IT (120), ECE (180), EEE (60), Mechanical (60), Civil (60).\n"
                "- **Postgraduate:** M.Tech (CSE, VLSI, Power Electronics, Structural, Thermal), MBA, MCA, BCA.\n"
                "- **Diploma:** Polytechnic programs in CSE, ECE, EEE, Mech, Civil.\n\n"
                "[Fee Details](query:What is BTech fee structure?) | [Admissions Process](query:How to get admission via EAPCET?)")
    if any(k in q for k in ["location", "address", "contact", "phone", "ఎక్కడ ఉంది", "ఫోన్"]):
        return ("**QIS College Location & Contact:**\n"
                "- **Address:** Vengamukkapalem, Pondur Road, Ongole, Prakasam Dist, Andhra Pradesh - 523272.\n"
                "- **Phone:** +91 92464 19542 / +91 92464 19543\n"
                "- **Email:** principal@qiscet.edu.in | **Website:** https://www.qiscet.edu.in\n"
                "- **Transport:** ~6 km from Ongole Railway Station, near NH-16.\n\n"
                "[Campus Gallery](query:Tell me about campus facilities) | [Principal Info](query:Who is the principal of QIS?)")

    intel_info = ""
    if build_realtime_intel and user_query:
        try:
            intel = build_realtime_intel(user_query, force_fetch=False)
            if intel and intel.get("wiki_knowledge"):
                intel_info = f"\n\n**Knowledge Reference:**\n{intel['wiki_knowledge']}\n"
        except Exception:
            pass
    return (f"నమస్కారం! I am **QIS AI**, your universal companion.\n\n"
            f"Regarding your query **'{user_query}'**:{intel_info}\n"
            "Live AI models are currently busy or no API key is configured. Please check your **AI Key** settings or try again in a moment.\n\n"
            "[QIS College Overview](query:Tell me about QIS College) | [Courses & Fees](query:What are courses and fees in QIS?)")


def call_gemini_api(api_key: str, model: str, messages: List[Dict[str, Any]], temperature: float = 0.6) -> str:
    """Direct high-speed Google Gemini API handler."""
    clean_model = model if (model and "gemini" in model.lower()) else "gemini-2.0-flash"
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{clean_model}:generateContent?key={api_key}"
    payload = _to_gemini_payload(messages, temperature)

    r = http_session.post(url, json=payload, timeout=20)
    if r.status_code == 200:
        data = r.json()
        candidates = data.get("candidates", [])
        if candidates:
            parts = candidates[0].get("content", {}).get("parts", [])
            text = "".join(p.get("text", "") for p in parts if isinstance(p, dict))
            if text.strip():
                return text
    raise RuntimeError(f"Gemini API returned status {r.status_code}: {r.text[:200]}")


def call_openrouter_api(api_key: str, model: Optional[str], messages: List[Dict[str, Any]], temperature: float = 0.6) -> Dict[str, Any]:
    """Robust OpenRouter completion with reasoning-disable fast path and verified fallback cascade."""
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "HTTP-Referer": "https://qiscet.edu.in",
        "X-Title": "QIS AI Assistant"
    }

    has_image = _has_image_payload(messages)
    candidates = _build_openrouter_candidates(model, has_image)

    last_err = ""
    for cand in candidates:
        for disable_reasoning in ([True, False] if cand.startswith(REASONING_DISABLE_PREFIXES) else [False]):
            payload = _openrouter_payload(cand, messages, temperature, stream=False, disable_reasoning=disable_reasoning)
            try:
                r = http_session.post(
                    "https://openrouter.ai/api/v1/chat/completions",
                    headers=headers,
                    json=payload,
                    timeout=18
                )
                if r.status_code == 200:
                    data = r.json()
                    choices = data.get("choices") or []
                    if choices:
                        msg = choices[0].get("message") or {}
                        content = msg.get("content")
                        if isinstance(content, str) and content.strip():
                            return {
                                "role": "assistant",
                                "content": content,
                                "used_model": cand
                            }
                    last_err = f"{cand}: empty content"
                    break
                if r.status_code == 400 and disable_reasoning:
                    # Endpoint may mandate reasoning; retry without reasoning override
                    last_err = f"{cand}: 400 reasoning rejected"
                    continue
                if r.status_code in (402, 404, 429, 500, 502, 503, 504):
                    last_err = f"{cand} status {r.status_code}"
                    break
                last_err = f"{cand}: {r.text[:150]}"
                break
            except Exception as e:
                last_err = f"{cand} error: {e}"
                break

    raise RuntimeError(f"All models exhausted. Last error: {last_err}")


@app.post("/api/chat")
def proxy_chat(req: ChatRequest):
    api_key = ACTIVE_CONFIG["api_key"]
    provider = ACTIVE_CONFIG["provider"]
    raw_messages = [msg.model_dump() for msg in req.messages]
    last_user_msg = _extract_last_user_text(raw_messages)

    if not api_key:
        return {
            "role": "assistant",
            "content": generate_emergency_answer(last_user_msg),
            "used_model": "local-fallback"
        }

    prepared_messages = _prepare_messages(raw_messages, last_user_msg)
    temp = req.temperature if req.temperature is not None else 0.6

    if provider == "gemini" or api_key.startswith("AIzaSy"):
        try:
            reply_text = call_gemini_api(api_key, req.model or ACTIVE_CONFIG["default_model"], prepared_messages, temp)
            return {
                "role": "assistant",
                "content": reply_text,
                "used_model": req.model or ACTIVE_CONFIG["default_model"]
            }
        except Exception as gem_err:
            print(f"Gemini API attempt error: {gem_err}")
    else:
        try:
            return call_openrouter_api(api_key, req.model, prepared_messages, temp)
        except Exception as or_err:
            print(f"OpenRouter cascade error: {or_err}")

    return {
        "role": "assistant",
        "content": generate_emergency_answer(last_user_msg),
        "used_model": "resilient-intelligence-fallback"
    }


def _stream_gemini_sse(api_key: str, model: str, messages: List[Dict[str, Any]], temperature: float) -> Generator[str, None, None]:
    clean_model = model if (model and "gemini" in model.lower()) else "gemini-2.0-flash"
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{clean_model}:streamGenerateContent?alt=sse&key={api_key}"
    payload = _to_gemini_payload(messages, temperature)

    yielded_any = False
    with http_session.post(url, json=payload, stream=True, timeout=20) as r:
        r.encoding = "utf-8"
        if r.status_code != 200:
            raise RuntimeError(f"Gemini SSE status {r.status_code}: {r.text[:150]}")
        for line in r.iter_lines(decode_unicode=True):
            if not line or not line.startswith("data:"):
                continue
            raw_json = line[5:].strip()
            if not raw_json:
                continue
            try:
                data = json.loads(raw_json)
                candidates = data.get("candidates") or []
                if candidates:
                    parts = candidates[0].get("content", {}).get("parts") or []
                    text = "".join(p.get("text", "") for p in parts if isinstance(p, dict))
                    if text:
                        yielded_any = True
                        yield f"data: {json.dumps({'choices': [{'delta': {'content': text}}]})}\n\n"
            except json.JSONDecodeError:
                continue

    if not yielded_any:
        raise RuntimeError("Gemini SSE yielded no content")
    yield "data: [DONE]\n\n"


def _stream_local_fallback(user_query: str) -> Generator[str, None, None]:
    ans = generate_emergency_answer(user_query)
    words = ans.split(" ")
    for i, w in enumerate(words):
        piece = w if i == len(words) - 1 else w + " "
        yield f"data: {json.dumps({'choices': [{'delta': {'content': piece}}]})}\n\n"
        time.sleep(0.012)
    yield "data: [DONE]\n\n"


@app.post("/api/chat/stream")
def proxy_chat_stream(req: ChatRequest):
    """High-speed SSE Streaming endpoint supporting OpenRouter + Gemini with zero-crash fallback."""
    api_key = ACTIVE_CONFIG["api_key"]
    provider = ACTIVE_CONFIG["provider"]
    raw_messages = [msg.model_dump() for msg in req.messages]
    last_user_msg = _extract_last_user_text(raw_messages)
    prepared_messages = _prepare_messages(raw_messages, last_user_msg)
    has_image = _has_image_payload(prepared_messages)
    temp = req.temperature if req.temperature is not None else 0.6

    def event_stream_generator() -> Generator[str, None, None]:
        if not api_key:
            yield from _stream_local_fallback(last_user_msg)
            return

        if provider == "gemini" or api_key.startswith("AIzaSy"):
            try:
                yield from _stream_gemini_sse(api_key, req.model or ACTIVE_CONFIG["default_model"], prepared_messages, temp)
                return
            except Exception as gem_err:
                print(f"Gemini stream error: {gem_err}")
                yield from _stream_local_fallback(last_user_msg)
                return

        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "HTTP-Referer": "https://qiscet.edu.in",
            "X-Title": "QIS AI Assistant"
        }

        candidates = _build_openrouter_candidates(req.model, has_image)
        for cand in candidates:
            disable_options = [True, False] if cand.startswith(REASONING_DISABLE_PREFIXES) else [False]
            for disable_reasoning in disable_options:
                yielded_content = False
                try:
                    payload = _openrouter_payload(cand, prepared_messages, temp, stream=True, disable_reasoning=disable_reasoning)
                    with http_session.post(
                        "https://openrouter.ai/api/v1/chat/completions",
                        headers=headers,
                        json=payload,
                        stream=True,
                        timeout=18
                    ) as r:
                        r.encoding = "utf-8"
                        if r.status_code == 400 and disable_reasoning:
                            continue
                        if r.status_code != 200:
                            break

                        for line in r.iter_lines(decode_unicode=True):
                            if not line:
                                continue
                            clean_line = line.strip()
                            if clean_line == "data: [DONE]":
                                if yielded_content:
                                    yield "data: [DONE]\n\n"
                                break
                            if clean_line.startswith("data: "):
                                raw_json = clean_line[6:]
                                try:
                                    parsed = json.loads(raw_json)
                                except json.JSONDecodeError:
                                    continue
                                if "error" in parsed:
                                    break
                                choices = parsed.get("choices") or []
                                delta_content = choices[0].get("delta", {}).get("content") if choices else None
                                if delta_content:
                                    yielded_content = True
                                    yield f"{clean_line}\n\n"
                        if yielded_content:
                            return
                        # Upstream returned 200 with empty content (e.g. reasoning-only); try next model
                        break
                except Exception as stream_err:
                    print(f"Stream attempt failed for {cand}: {stream_err}")
                    if yielded_content:
                        yield "data: [DONE]\n\n"
                        return
                    break

        yield from _stream_local_fallback(last_user_msg)

    return StreamingResponse(
        event_stream_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    print("=" * 60)
    print("🚀 QIS College AI Assistant High-Capacity Portal")
    print(f"🌐 Running at: http://localhost:{port}")
    print(f"🔑 Key Provider: {ACTIVE_CONFIG['provider']} | Model: {ACTIVE_CONFIG['default_model']}")
    print("=" * 60)
    uvicorn.run(
        "main:app",
        app_dir=str(BASE_DIR),
        host="0.0.0.0",
        port=port,
        reload=True,
        reload_dirs=[str(BASE_DIR)],
        limit_concurrency=1000,
    )
