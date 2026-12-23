"""
Live World & Daily Tech Intelligence Engine for QIS AI
Provides real-time web gathering with fast timeouts and in-memory caching:
- Daily Tech Trends (Hacker News Live API)
- Real-time Tech & World News (Google News RSS)
- In-depth Conceptual World Knowledge (Wikipedia REST API)
"""

import re
import time
import xml.etree.ElementTree as ET
from typing import Any, Dict, List, Optional

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

HEADERS = {
    "User-Agent": "Qisbot-Intelligence-Agent/2.1 (contact: admin@qiscet.edu.in)"
}

_SESSION = requests.Session()
_ADAPTER = HTTPAdapter(pool_connections=10, pool_maxsize=20, max_retries=Retry(total=1, backoff_factor=0.2))
_SESSION.mount("https://", _ADAPTER)
_SESSION.mount("http://", _ADAPTER)

# In-memory cache for live feed (10-minute TTL)
_FEED_CACHE: Dict[str, Any] = {
    "timestamp": 0.0,
    "headlines": [],
    "tech_trends": []
}

# In-memory cache for Wikipedia lookups (1-hour TTL, caches misses too)
_WIKI_CACHE: Dict[str, Dict[str, Any]] = {}
_WIKI_TTL_SECONDS = 3600

# Keywords where Wikipedia lookup would add noise or latency
_SKIP_WIKI_KEYWORDS = (
    "qis", "qiscet", "eamcet", "eapcet", "jntuk", "ongole", "hostel",
    "fee", "fees", "feezu", "placement", "placements", "btech", "mtech",
    "principal", "admission", "admissions", "course", "courses", "hello",
    "hi", "hey", "namaste", "thanks", "thank you", "who am i", "python",
    "javascript", "java", "c++", "react", "html", "css", "sql", "code",
    "debug", "write a", "create a", "build a", "fix this"
)


def fetch_daily_tech_feed(max_age_seconds: int = 600, allow_network: bool = True) -> Dict[str, List[str]]:
    """Fetches daily tech headlines and trends, cached for 10 minutes."""
    now = time.time()
    if now - _FEED_CACHE["timestamp"] < max_age_seconds and (_FEED_CACHE["headlines"] or _FEED_CACHE["tech_trends"]):
        return {
            "headlines": _FEED_CACHE["headlines"],
            "tech_trends": _FEED_CACHE["tech_trends"]
        }

    if not allow_network:
        return {
            "headlines": _FEED_CACHE["headlines"],
            "tech_trends": _FEED_CACHE["tech_trends"]
        }

    headlines: List[str] = []
    tech_trends: List[str] = []

    # 1. Fetch Hacker News Front-Page Top Stories
    try:
        hn_res = _SESSION.get(
            "https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=5",
            headers=HEADERS,
            timeout=2.5
        )
        if hn_res.status_code == 200:
            for hit in hn_res.json().get("hits", []):
                title = hit.get("title")
                points = hit.get("points", 0)
                if title:
                    tech_trends.append(f"{title} ({points} upvotes)")
    except Exception:
        pass

    # 2. Fetch Google News Technology Feed (RSS)
    try:
        news_res = _SESSION.get(
            "https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en-IN&gl=IN&ceid=IN:en",
            headers=HEADERS,
            timeout=2.5
        )
        if news_res.status_code == 200:
            root = ET.fromstring(news_res.text)
            for item in root.findall(".//item")[:4]:
                title_elem = item.find("title")
                if title_elem is not None and title_elem.text:
                    clean_title = re.sub(r"\s*-\s*[^-]+$", "", title_elem.text).strip()
                    if clean_title:
                        headlines.append(clean_title)
    except Exception:
        pass

    # Update timestamp even on partial failure to avoid hammering upstream on every message
    _FEED_CACHE["timestamp"] = now
    if headlines:
        _FEED_CACHE["headlines"] = headlines
    if tech_trends:
        _FEED_CACHE["tech_trends"] = tech_trends

    return {
        "headlines": _FEED_CACHE["headlines"],
        "tech_trends": _FEED_CACHE["tech_trends"]
    }


def clean_query_for_search(text: str) -> str:
    """Strips conversational noise to extract key search entities."""
    cleaned = re.sub(
        r"^(what is|who is|tell me about|explain|how does|what are|can you explain|help me with|please explain|how to|why is|difference between|latest news about|today's news on)\s+",
        "",
        text.strip(),
        flags=re.IGNORECASE
    )
    cleaned = re.sub(r"[?!.,]", "", cleaned).strip()
    return cleaned[:100]


def fetch_wikipedia_knowledge(topic: str) -> Optional[str]:
    """Fetches concise conceptual knowledge from Wikipedia with positive/negative caching."""
    clean_topic = clean_query_for_search(topic)
    if not clean_topic or len(clean_topic) < 3:
        return None

    cache_key = clean_topic.lower()
    cached = _WIKI_CACHE.get(cache_key)
    if cached and (time.time() - cached["ts"] < _WIKI_TTL_SECONDS):
        return cached["value"]

    knowledge: Optional[str] = None
    try:
        search_url = (
            "https://en.wikipedia.org/w/api.php"
            f"?action=query&list=search&srsearch={requests.utils.quote(clean_topic)}&srlimit=1&format=json&utf8="
        )
        s_res = _SESSION.get(search_url, headers=HEADERS, timeout=2.5)
        if s_res.status_code == 200:
            results = s_res.json().get("query", {}).get("search", [])
            if results:
                best_title = results[0]["title"]
                summary_url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{requests.utils.quote(best_title)}"
                sum_res = _SESSION.get(summary_url, headers=HEADERS, timeout=2.5)
                if sum_res.status_code == 200:
                    data = sum_res.json()
                    extract = data.get("extract")
                    if extract and len(extract) > 40:
                        knowledge = f"**{best_title}**: {extract}"
    except Exception:
        pass

    _WIKI_CACHE[cache_key] = {"ts": time.time(), "value": knowledge}
    # Bound cache size to prevent unbounded memory growth
    if len(_WIKI_CACHE) > 256:
        oldest_key = min(_WIKI_CACHE, key=lambda k: _WIKI_CACHE[k]["ts"])
        _WIKI_CACHE.pop(oldest_key, None)

    return knowledge


def build_realtime_intel(user_query: str, force_fetch: bool = False) -> Dict[str, Any]:
    """
    Constructs an augmented real-time intelligence payload for prompt injection.
    Only performs external network calls when relevant to the user query (or force_fetch=True)
    to keep normal QIS/coding chat responses sub-second.
    """
    date_str = time.strftime("%A, %B %d, %Y")
    query_lower = (user_query or "").lower().strip()

    is_news_or_daily_query = any(w in query_lower for w in (
        "today", "daily", "news", "latest", "recent", "trend", "trending",
        "current", "updates", "2026", "what's new", "whats new", "happenings"
    ))

    is_factual_question = (
        len(query_lower.split()) >= 2
        and any(query_lower.startswith(p) for p in ("what is ", "who is ", "where is ", "explain ", "tell me about ", "history of "))
        and not any(k in query_lower for k in _SKIP_WIKI_KEYWORDS)
    )

    should_fetch_feed = force_fetch or is_news_or_daily_query
    feed = fetch_daily_tech_feed(allow_network=should_fetch_feed)

    wiki_knowledge = None
    if not is_news_or_daily_query and (force_fetch or is_factual_question):
        wiki_knowledge = fetch_wikipedia_knowledge(user_query)

    context_parts = [f"CURRENT REAL-TIME DATE: {date_str}"]

    if feed["tech_trends"] and should_fetch_feed:
        trends_preview = "\n- ".join(feed["tech_trends"][:4])
        context_parts.append(f"LIVE TECH COMMUNITY TRENDS (Updated Today):\n- {trends_preview}")

    if feed["headlines"] and should_fetch_feed:
        headlines_preview = "\n- ".join(feed["headlines"][:3])
        context_parts.append(f"TODAY'S GLOBAL TECH HEADLINES:\n- {headlines_preview}")

    if wiki_knowledge:
        context_parts.append(f"VERIFIED FACTUAL KNOWLEDGE BASE:\n{wiki_knowledge}")

    return {
        "date_str": date_str,
        "context_text": "\n\n".join(context_parts),
        "headlines": feed["headlines"],
        "tech_trends": feed["tech_trends"],
        "wiki_knowledge": wiki_knowledge
    }
