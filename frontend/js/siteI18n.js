/**
 * QIS College Website Multilingual i18n Engine
 * Supports: English (en), Telugu (te), Hindi (hi), Tamil (ta), Kannada (kn)
 * Uses simple, everyday, easily understandable words for every language.
 */

const SITE_LANG_STORAGE_KEY = 'qis_site_lang';

const SITE_LANGUAGES = [
    { code: 'en', word: 'Language', native: 'English', english: 'English', flag: '🇬🇧', chatCode: 'en' },
    { code: 'te', word: 'భాష', native: 'తెలుగు', english: 'Telugu', flag: '🇮🇳', chatCode: 'te-script' },
    { code: 'hi', word: 'भाषा', native: 'हिन्दी', english: 'Hindi', flag: '🇮🇳', chatCode: 'hi' },
    { code: 'ta', word: 'மொழி', native: 'தமிழ்', english: 'Tamil', flag: '🇮🇳', chatCode: 'ta' },
    { code: 'kn', word: 'ಭಾಷೆ', native: 'ಕನ್ನಡ', english: 'Kannada', flag: '🇮🇳', chatCode: 'kn' }
];

const SITE_TRANSLATIONS = {
    en: {
        // Header & Common
        logo_title: 'QIS COLLEGE',
        logo_sub: 'Engineering & Tech',
        nav_overview: 'Overview',
        nav_academics: 'Academics',
        nav_placements: 'Placements',
        nav_campus: 'Campus',
        nav_about: 'About',
        theme_dark: 'Dark',
        theme_light: 'Light',
        theme_dark_title: 'Switch to Dark Mode',
        theme_light_title: 'Switch to Light Mode',
        badge_autonomous: 'NAAC A+ Autonomous',
        lang_btn_title: 'Choose website language',
        lang_dropdown_heading: 'Select Website Language',

        // Hero
        hero_badge: '✨ JNTUK Autonomous & NAAC A+ Accredited Campus',
        hero_title_line1: 'Empowering Future',
        hero_title_line2: 'Innovators & Leaders',
        hero_desc: 'Established in 1998 in Ongole. QIS College delivers world-class engineering education, cutting-edge research centers of excellence, and 800+ top tier career placements annually.',
        hero_cta_chat: '💬 Launch QIS AI Portal',
        hero_cta_explore: 'Explore Programs',
        stat_offers_lbl: 'Campus Placement Offers',
        stat_pkg_lbl: 'Highest On-Campus Offer',
        stat_naac_lbl: 'NAAC Accreditation',
        stat_code_lbl: 'AP EAMCET Code',

        // Portal Section & Tabs
        portal_title_prefix: 'Interactive Academic',
        portal_title_accent: 'Data Portal',
        portal_subtitle: 'Explore undergraduate B.Tech courses, fee structures, and placement track records.',
        tab_courses: '📚 Degree Programs',
        tab_fees: '💰 Fee Estimator',
        tab_placements: '🚀 Placements Track',

        // Courses Sidebar & Dynamic Content
        cat_btech: 'B.Tech (Engineering)',
        cat_mtech: 'M.Tech (Postgraduate)',
        cat_management: 'MBA & MCA Programs',
        course_btech_title: 'B.Tech Programs (Undergraduate - 4 Years)',
        course_btech_desc: 'JNTUK Autonomous curriculum aligned with Industry 4.0 standards. AP EAMCET Counselling Code: QISE.',
        course_mtech_title: 'M.Tech Programs (Postgraduate - 2 Years)',
        course_mtech_desc: 'Advanced specialization with modern research labs, Texas Instruments Center, and thesis mentorship.',
        course_mgmt_title: 'Management & Computer Applications',
        course_mgmt_desc: 'Professional degrees focused on leadership, business analytics, and software application development.',

        tag_btech_cse: 'Computer Science & Engineering (CSE) - 240 Seats',
        tag_btech_aiml: 'CSE - Artificial Intelligence & ML - 180 Seats',
        tag_btech_ds: 'CSE - Data Science - 120 Seats',
        tag_btech_iot: 'CSE - IoT & Cyber Security - 60 Seats',
        tag_btech_it: 'Information Technology (IT) - 120 Seats',
        tag_btech_ece: 'Electronics & Communication (ECE) - 180 Seats',
        tag_btech_eee: 'Electrical & Electronics (EEE) - 60 Seats',
        tag_btech_civil: 'Civil Engineering - 60 Seats',
        tag_btech_mech: 'Mechanical Engineering - 60 Seats',

        tag_mtech_cse: 'Computer Science & Engineering (CSE)',
        tag_mtech_vlsi: 'VLSI & Embedded Systems',
        tag_mtech_pe: 'Power Electronics & Drives',
        tag_mtech_struct: 'Structural Engineering',
        tag_mtech_thermal: 'Thermal Engineering',

        tag_mgmt_mba: 'MBA (Dual: HR, Finance, Marketing, Systems)',
        tag_mgmt_mbah: 'MBA - Hospital & Healthcare Management',
        tag_mgmt_mca: 'MCA (Master of Computer Applications - 2 Years)',
        tag_mgmt_bca: 'BCA (Bachelor of Computer Applications - 3 Years)',

        // Fee Estimator
        fee_calc_title: 'Annual Fee Calculator',
        fee_calc_sub: 'Estimate tuition fee and optional hostel/transport facilities.',
        fee_select_label: 'Select Degree & Course',
        fee_opt_btech: 'B.Tech (Regular / Specialization) - 4 Years',
        fee_opt_mtech: 'M.Tech (Postgraduate Specialization) - 2 Years',
        fee_opt_mbamca: 'MBA / MCA Professional Degrees - 2 Years',
        fee_hostel_check: 'Hostel Facility (₹75,000/yr)',
        fee_bus_check: 'Campus Transport (₹18,000/yr)',
        fee_row_tuition: 'Tuition Fee (Annual):',
        fee_row_hostel: 'Hostel & Mess Charge:',
        fee_row_bus: 'Bus Transport Fee:',
        fee_row_total: 'Estimated Total Annual Cost:',
        schol_title: 'Scholarships & Financial Aid',
        schol_desc: 'Eligible candidates can avail full fee reimbursement under government scheme Jagananna Vidya Deevena (JVD).',
        schol_1: 'AP EAMCET Convenor Quota Fee Subsidies',
        schol_2: 'Merit-based waivers for top EAMCET rankers',
        schol_3: 'National Scholarship Portal (NSP) assistance',

        // Placements
        pl_track_title: 'Placement Track Record',
        pl_track_desc: 'Consistent high recruiter turnout year after year.',
        pl_offers_val: '824 Offers',
        pl_offers_sub: 'Recorded for recent batch',
        pl_top_title: 'Top Package Offer',
        pl_top_desc: 'Offered by multinational media giant DAZN.',
        pl_top_sub: 'Highest Salary Package',

        // Gallery
        gal_title_prefix: 'World Class',
        gal_title_accent: 'Campus Infrastructure',
        gal_subtitle: 'Sprawling 13-acre green campus equipped with modern laboratories, digital library, and sports arena.',
        gal_1: 'Main Administrative Block',
        gal_2: 'Central Resource Library',
        gal_3: 'Graduation Convocation',
        gal_4: 'Smart Learning Classrooms',

        // Footer
        footer_desc: 'Autonomous institution under JNTUK. NAAC A+ Grade accredited. Dedicated to technical excellence since 1998.',
        footer_quick: 'Quick Links',
        footer_about_qis: 'About QISCET',
        footer_programs: 'Degree Programs',
        footer_placement_cell: 'Placement Cell',
        footer_infra: 'Campus Infrastructure',
        footer_admissions: 'Admissions',
        footer_eamcet: 'EAMCET Code: QISE',
        footer_mgmt_quota: 'Management Quota',
        footer_hostels: 'Hostels & Amenities',
        footer_contact: 'Campus Contact',
        footer_addr1: '📍 Vengamukkapalem, Ongole',
        footer_addr2: 'Prakasam Dist, AP - 523272',
        footer_rights: '© 2026 QIS College of Engineering and Technology. All Rights Reserved.',
        footer_powered: 'Powered by',
        footer_engine: 'QIS AI Engine',

        // Chatbot UI
        chat_fab: '💬 Ask QIS AI',
        chat_subtitle: 'Universal Companion & Campus Assistant',
        chat_lang_title: 'Select Response Language',
        chat_lang_sub: 'Choose your preferred language or leave on Auto-Detect.',
        chat_greeting: 'నమస్కారం! (Hello!) I am **QIS AI**, your friendly AI companion for QIS College and world knowledge! 🌟 How can I help you today?',
        chip_courses: 'B.Tech Courses',
        chip_fees: 'Fees',
        chip_placements: 'Placements',
        chip_hostel: 'Hostel',
        chip_admissions: 'Admissions',
        chip_contact: 'Contact',
        chat_placeholder: 'Type keyword (e.g., fee, python, placement) or question...',
        chat_predict_label: '⚡ CHEKRO Predict:',
        chat_predict_hint: '(Press Tab ↹ or click to complete)',
        chat_disclaimer: 'CHEKRO AI Architecture. Next-Token & Predictive Context Expansion. Made by Chakri.',

        // About Page
        about_badge: 'Established 1998 · Sri Nidamanuri Educational Society',
        about_title_prefix: 'About',
        about_title_accent: 'QIS College of Engineering & Technology',
        about_subtitle: 'An autonomous JNTUK-affiliated engineering institution in Ongole, Andhra Pradesh, recognized by UGC, approved by AICTE, and accredited with NAAC A+ Grade.',
        about_highlights_title: 'Institutional Highlights',
        about_h1_k: 'Affiliation:',
        about_h1_v: 'JNTU Kakinada (Autonomous under UGC 2(f) & 12(B))',
        about_h2_k: 'Accreditations:',
        about_h2_v: 'NAAC A+ Grade, NBA Accredited (CSE, ECE, EEE, Mech, IT), ISO 9001:2015',
        about_h3_k: 'NIRF Band:',
        about_h3_v: '201–300 Rank Band (Engineering)',
        about_h4_k: 'AP EAPCET Code:',
        about_h4_v: 'QISE / QISC',
        about_h5_k: 'Campus:',
        about_h5_v: '13+ acre eco-friendly Wi-Fi campus on Pondur Road, Ongole',
        about_lead_title: 'Leadership & Contact',
        about_l1_k: 'Founder & Chairman:',
        about_l1_v: 'Sri Nidamanuri Nageswara Rao',
        about_l2_k: 'Executive Chairman:',
        about_l2_v: 'Dr. N.S. Kalyan Chakravarthy',
        about_l3_k: 'Secretary & Correspondent:',
        about_l3_v: 'Sri N. Surya Kalyan Chakravarthy',
        about_l4_k: 'Principal:',
        about_l4_v: 'Dr. Y.V. Hanumantha Rao, M.Tech, Ph.D',
        about_l5_k: 'Contact:',
        about_l5_v: '+91 92464 19542 · principal@qiscet.edu.in',
        about_cta_title: 'Have Questions About Admissions or Fees?',
        about_cta_desc: 'Return to the interactive portal to estimate annual fees, browse courses, or chat live with QIS AI.',
        about_cta_btn: '← Back to Interactive Portal'
    },

    te: {
        logo_title: 'QIS కాలేజీ',
        logo_sub: 'ఇంజనీరింగ్ & టెక్',
        nav_overview: 'ముఖ్యాంశాలు',
        nav_academics: 'కోర్సులు',
        nav_placements: 'ఉద్యోగాలు',
        nav_campus: 'క్యాంపస్',
        nav_about: 'మా గురించి',
        theme_dark: 'డార్క్',
        theme_light: 'లైట్',
        theme_dark_title: 'డార్క్ మోడ్‌కు మార్చండి',
        theme_light_title: 'లైట్ మోడ్‌కు మార్చండి',
        badge_autonomous: 'NAAC A+ అటానమస్',
        lang_btn_title: 'వెబ్‌సైట్ భాషను ఎంచుకోండి',
        lang_dropdown_heading: 'వెబ్‌సైట్ భాషను ఎంచుకోండి',

        hero_badge: '✨ JNTUK అటానమస్ & NAAC A+ గుర్తింపు పొందిన క్యాంపస్',
        hero_title_line1: 'భవిష్యత్ ఇంజనీర్లను',
        hero_title_line2: 'మరియు నాయకులను తీర్చిదిద్దుతున్నాం',
        hero_desc: '1998లో ఒంగోలులో ప్రారంభమైంది. QIS కాలేజీ నాణ్యమైన ఇంజనీరింగ్ విద్య, ఆధునిక పరిశోధన ల్యాబ్‌లు మరియు ప్రతి సంవత్సరం 800+ ఉద్యోగ అవకాశాలను అందిస్తోంది.',
        hero_cta_chat: '💬 QIS AI తో మాట్లాడండి',
        hero_cta_explore: 'కోర్సులు చూడండి',
        stat_offers_lbl: 'క్యాంపస్ ఉద్యోగ ఆఫర్లు',
        stat_pkg_lbl: 'అత్యధిక ప్యాకేజీ ఆఫర్',
        stat_naac_lbl: 'NAAC గ్రేడ్ గుర్తింపు',
        stat_code_lbl: 'AP EAMCET కోడ్',

        portal_title_prefix: 'ఇంటరాక్టివ్ విద్యా',
        portal_title_accent: 'సమాచార పోర్టల్',
        portal_subtitle: 'B.Tech కోర్సులు, ఫీజుల వివరాలు మరియు ప్లేస్‌మెంట్ రికార్డులను సులభంగా చూడండి.',
        tab_courses: '📚 డిగ్రీ కోర్సులు',
        tab_fees: '💰 ఫీజు లెక్కింపు',
        tab_placements: '🚀 ప్లేస్‌మెంట్లు',

        cat_btech: 'B.Tech (ఇంజనీరింగ్)',
        cat_mtech: 'M.Tech (పోస్ట్ గ్రాడ్యుయేట్)',
        cat_management: 'MBA & MCA కోర్సులు',
        course_btech_title: 'B.Tech కోర్సులు (డిగ్రీ - 4 సంవత్సరాలు)',
        course_btech_desc: 'పరిశ్రమ అవసరాలకు తగ్గ JNTUK అటానమస్ సిలబస్. AP EAMCET కౌన్సెలింగ్ కోడ్: QISE.',
        course_mtech_title: 'M.Tech కోర్సులు (పీజీ - 2 సంవత్సరాలు)',
        course_mtech_desc: 'ఆధునిక పరిశోధన ల్యాబ్‌లు, టెక్సాస్ ఇన్‌స్ట్రుమెంట్స్ సెంటర్ మరియు థీసిస్ మార్గదర్శకత్వంతో ప్రత్యేక కోర్సులు.',
        course_mgmt_title: 'మేనేజ్‌మెంట్ & కంప్యూటర్ అప్లికేషన్స్',
        course_mgmt_desc: 'నాయకత్వం, బిజినెస్ అనలిటిక్స్ మరియు సాఫ్ట్‌వేర్ డెవలప్‌మెంట్‌లో ఉద్యోగాలకు ఉపయోగపడే కోర్సులు.',

        tag_btech_cse: 'కంప్యూటర్ సైన్స్ (CSE) - 240 సీట్లు',
        tag_btech_aiml: 'CSE - AI & మెషిన్ లెర్నింగ్ - 180 సీట్లు',
        tag_btech_ds: 'CSE - డేటా సైన్స్ - 120 సీట్లు',
        tag_btech_iot: 'CSE - IoT & సైబర్ సెక్యూరిటీ - 60 సీట్లు',
        tag_btech_it: 'ఇన్ఫర్మేషన్ టెక్నాలజీ (IT) - 120 సీట్లు',
        tag_btech_ece: 'ఎలక్ట్రానిక్స్ & కమ్యూనికేషన్ (ECE) - 180 సీట్లు',
        tag_btech_eee: 'ఎలక్ట్రికల్ & ఎలక్ట్రానిక్స్ (EEE) - 60 సీట్లు',
        tag_btech_civil: 'సివిల్ ఇంజనీరింగ్ - 60 సీట్లు',
        tag_btech_mech: 'మెకానికల్ ఇంజనీరింగ్ - 60 సీట్లు',

        tag_mtech_cse: 'కంప్యూటర్ సైన్స్ (CSE)',
        tag_mtech_vlsi: 'VLSI & ఎంబెడెడ్ సిస్టమ్స్',
        tag_mtech_pe: 'పవర్ ఎలక్ట్రానిక్స్ & డ్రైవ్స్',
        tag_mtech_struct: 'స్ట్రక్చరల్ ఇంజనీరింగ్',
        tag_mtech_thermal: 'థర్మల్ ఇంజనీరింగ్',

        tag_mgmt_mba: 'MBA (HR, ఫైనాన్స్, మార్కెటింగ్, సిస్టమ్స్)',
        tag_mgmt_mbah: 'MBA - హాస్పిటల్ & హెల్త్‌కేర్ మేనేజ్‌మెంట్',
        tag_mgmt_mca: 'MCA (కంప్యూటర్ అప్లికేషన్స్ - 2 సం.)',
        tag_mgmt_bca: 'BCA (కంప్యూటర్ అప్లికేషన్స్ - 3 సం.)',

        fee_calc_title: 'వార్షిక ఫీజు లెక్కింపు',
        fee_calc_sub: 'ట్యూషన్ ఫీజు మరియు హాస్టల్ / బస్ సౌకర్యాల అంచనా ఖర్చు చూడండి.',
        fee_select_label: 'కోర్సును ఎంచుకోండి',
        fee_opt_btech: 'B.Tech (రెగ్యులర్ / స్పెషలైజేషన్) - 4 సం.',
        fee_opt_mtech: 'M.Tech (పోస్ట్ గ్రాడ్యుయేట్) - 2 సం.',
        fee_opt_mbamca: 'MBA / MCA ప్రొఫెషనల్ కోర్సులు - 2 సం.',
        fee_hostel_check: 'హాస్టల్ సౌకర్యం (₹75,000/సం.)',
        fee_bus_check: 'కాలేజీ బస్ సౌకర్యం (₹18,000/సం.)',
        fee_row_tuition: 'ట్యూషన్ ఫీజు (సంవత్సరానికి):',
        fee_row_hostel: 'హాస్టల్ & మెస్ ఛార్జీ:',
        fee_row_bus: 'బస్ ట్రాన్స్‌పోర్ట్ ఫీజు:',
        fee_row_total: 'మొత్తం వార్షిక అంచనా ఖర్చు:',
        schol_title: 'స్కాలర్‌షిప్‌లు & ఆర్థిక సహాయం',
        schol_desc: 'అర్హులైన విద్యార్థులకు ప్రభుత్వ జగనన్న విద్యా దీవెన (JVD) కింద పూర్తి ఫీజు రీయింబర్స్‌మెంట్ లభిస్తుంది.',
        schol_1: 'AP EAMCET కన్వీనర్ కోటా ఫీజు రాయితీలు',
        schol_2: 'మంచి EAMCET ర్యాంక్ విద్యార్థులకు మెరిట్ రాయితీలు',
        schol_3: 'నేషనల్ స్కాలర్‌షిప్ పోర్టల్ (NSP) సహాయం',

        pl_track_title: 'ప్లేస్‌మెంట్ల రికార్డు',
        pl_track_desc: 'ప్రతి సంవత్సరం పెద్ద కంపెనీలు క్యాంపస్‌కు వచ్చి ఉద్యోగాలు ఇస్తున్నాయి.',
        pl_offers_val: '824 ఆఫర్లు',
        pl_offers_sub: 'ఇటీవలి బ్యాచ్‌లో సాధించినవి',
        pl_top_title: 'అత్యధిక ప్యాకేజీ ఆఫర్',
        pl_top_desc: 'ప్రముఖ అంతర్జాతీయ మీడియా సంస్థ DAZN అందించిన ఆఫర్.',
        pl_top_sub: 'అత్యధిక వార్షిక వేతనం',

        gal_title_prefix: 'అత్యుత్తమ',
        gal_title_accent: 'క్యాంపస్ వసతులు',
        gal_subtitle: 'ఆధునిక ల్యాబ్‌లు, డిజిటల్ లైబ్రరీ మరియు క్రీడా మైదానాలతో 13 ఎకరాల పచ్చని క్యాంపస్.',
        gal_1: 'ప్రధాన పరిపాలనా భవనం',
        gal_2: 'సెంట్రల్ లైబ్రరీ',
        gal_3: 'గ్రాడ్యుయేషన్ వేడుక',
        gal_4: 'స్మార్ట్ తరగతి గదులు',

        footer_desc: 'JNTUK ఆధ్వర్యంలో అటానమస్ కళాశాల. NAAC A+ గ్రేడ్ గుర్తింపు. 1998 నుండి నాణ్యమైన ఇంజనీరింగ్ విద్యను అందిస్తోంది.',
        footer_quick: 'ముఖ్య లింకులు',
        footer_about_qis: 'QISCET గురించి',
        footer_programs: 'డిగ్రీ కోర్సులు',
        footer_placement_cell: 'ప్లేస్‌మెంట్ సెల్',
        footer_infra: 'క్యాంపస్ వసతులు',
        footer_admissions: 'అడ్మిషన్లు',
        footer_eamcet: 'EAMCET కోడ్: QISE',
        footer_mgmt_quota: 'మేనేజ్‌మెంట్ కోటా',
        footer_hostels: 'హాస్టల్ & సౌకర్యాలు',
        footer_contact: 'సంప్రదించండి',
        footer_addr1: '📍 వెంగముక్కపాలెం, ఒంగోలు',
        footer_addr2: 'ప్రకాశం జిల్లా, AP - 523272',
        footer_rights: '© 2026 QIS కాలేజ్ ఆఫ్ ఇంజనీరింగ్ అండ్ టెక్నాలజీ. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
        footer_powered: 'అందించేవారు:',
        footer_engine: 'QIS AI ఇంజిన్',

        chat_fab: '💬 QIS AI ని అడగండి',
        chat_subtitle: 'సాధారణ సహాయకుడు & కాలేజీ గైడ్',
        chat_lang_title: 'జవాబు భాషను ఎంచుకోండి',
        chat_lang_sub: 'మీకు నచ్చిన భాషను ఎంచుకోండి లేదా ఆటో-డిటెక్ట్‌లో ఉంచండి.',
        chat_greeting: 'నమస్కారం! నేను **QIS AI** — QIS కాలేజీ వివరాలతో పాటు ఏ ప్రశ్నకైనా సులభంగా సమాధానం చెప్పే మీ స్నేహపూర్వక AI సహాయకుడిని! 🌟 ఈరోజు మీకు ఏం సహాయం చేయాలి?',
        chip_courses: 'B.Tech కోర్సులు',
        chip_fees: 'ఫీజులు',
        chip_placements: 'ప్లేస్‌మెంట్లు',
        chip_hostel: 'హాస్టల్',
        chip_admissions: 'అడ్మిషన్లు',
        chip_contact: 'కాంటాక్ట్',
        chat_placeholder: 'పదం (ఉదా: fee, python, placement) లేదా ప్రశ్న టైప్ చేయండి...',
        chat_predict_label: '⚡ CHEKRO సూచన:',
        chat_predict_hint: '(Tab ↹ నొక్కండి లేదా క్లిక్ చేయండి)',
        chat_disclaimer: 'CHEKRO AI ఆర్కిటెక్చర్. తయారు చేసినవారు: చక్రి.',

        about_badge: 'స్థాపన 1998 · శ్రీ నిడమానూరి ఎడ్యుకేషనల్ సొసైటీ',
        about_title_prefix: 'మా గురించి:',
        about_title_accent: 'QIS కాలేజ్ ఆఫ్ ఇంజనీరింగ్ & టెక్నాలజీ',
        about_subtitle: 'ఒంగోలు, ఆంధ్రప్రదేశ్‌లో ఉన్న JNTUK అటానమస్ ఇంజనీరింగ్ కళాశాల. UGC గుర్తింపు, AICTE అనుమతి మరియు NAAC A+ గ్రేడ్ కలిగి ఉంది.',
        about_highlights_title: 'కళాశాల ముఖ్యాంశాలు',
        about_h1_k: 'అనుబంధం:',
        about_h1_v: 'JNTU కాకినాడ (UGC 2(f) & 12(B) అటానమస్)',
        about_h2_k: 'గుర్తింపులు:',
        about_h2_v: 'NAAC A+ గ్రేడ్, NBA గుర్తింపు (CSE, ECE, EEE, Mech, IT), ISO 9001:2015',
        about_h3_k: 'NIRF ర్యాంక్:',
        about_h3_v: '201–300 ర్యాంక్ బ్యాండ్ (ఇంజనీరింగ్)',
        about_h4_k: 'AP EAPCET కోడ్:',
        about_h4_v: 'QISE / QISC',
        about_h5_k: 'క్యాంపస్:',
        about_h5_v: 'పొందూరు రోడ్డు, ఒంగోలులో 13+ ఎకరాల వై-ఫై క్యాంపస్',
        about_lead_title: 'నాయకత్వం & సంప్రదింపు',
        about_l1_k: 'స్థాపకులు & ఛైర్మన్:',
        about_l1_v: 'శ్రీ నిడమానూరి నాగేశ్వర రావు',
        about_l2_k: 'ఎగ్జిక్యూటివ్ ఛైర్మన్:',
        about_l2_v: 'డా. N.S. కళ్యాణ్ చక్రవర్తి',
        about_l3_k: 'సెక్రటరీ & కరస్పాండెంట్:',
        about_l3_v: 'శ్రీ N. సూర్య కళ్యాణ్ చక్రవర్తి',
        about_l4_k: 'ప్రిన్సిపాల్:',
        about_l4_v: 'డా. Y.V. హనుమంత రావు, M.Tech, Ph.D',
        about_l5_k: 'సంప్రదించండి:',
        about_l5_v: '+91 92464 19542 · principal@qiscet.edu.in',
        about_cta_title: 'అడ్మిషన్లు లేదా ఫీజుల గురించి సందేహాలు ఉన్నాయా?',
        about_cta_desc: 'ఫీజు అంచనా వేయడానికి, కోర్సులు చూడటానికి లేదా QIS AI తో మాట్లాడటానికి పోర్టల్‌కు తిరిగి వెళ్ళండి.',
        about_cta_btn: '← పోర్టల్‌కు తిరిగి వెళ్ళండి'
    },

    hi: {
        logo_title: 'QIS कॉलेज',
        logo_sub: 'इंजीनियरिंग और टेक',
        nav_overview: 'मुख्य पेज',
        nav_academics: 'कोर्स',
        nav_placements: 'प्लेसमेंट',
        nav_campus: 'कैंपस',
        nav_about: 'हमारे बारे में',
        theme_dark: 'डार्क',
        theme_light: 'लाइट',
        theme_dark_title: 'डार्क मोड चालू करें',
        theme_light_title: 'लाइट मोड चालू करें',
        badge_autonomous: 'NAAC A+ ऑटोनॉमस',
        lang_btn_title: 'वेबसाइट की भाषा चुनें',
        lang_dropdown_heading: 'वेबसाइट की भाषा चुनें',

        hero_badge: '✨ JNTUK ऑटोनॉमस और NAAC A+ मान्यता प्राप्त कैंपस',
        hero_title_line1: 'भविष्य के इंजीनियर और',
        hero_title_line2: 'लीडर तैयार कर रहे हैं',
        hero_desc: '1998 में ओंगोल में स्थापित। QIS कॉलेज बेहतर इंजीनियरिंग शिक्षा, आधुनिक रिसर्च लैब और हर साल 800+ शानदार नौकरी के अवसर प्रदान करता है।',
        hero_cta_chat: '💬 QIS AI से बात करें',
        hero_cta_explore: 'कोर्स देखें',
        stat_offers_lbl: 'कैंपस प्लेसमेंट ऑफर',
        stat_pkg_lbl: 'सबसे ज़्यादा पैकेज',
        stat_naac_lbl: 'NAAC ग्रेड मान्यता',
        stat_code_lbl: 'AP EAMCET कोड',

        portal_title_prefix: 'इंटरएक्टिव एकेडमिक',
        portal_title_accent: 'डेटा पोर्टल',
        portal_subtitle: 'B.Tech कोर्स, फीस की जानकारी और प्लेसमेंट रिकॉर्ड आसानी से देखें।',
        tab_courses: '📚 डिग्री कोर्स',
        tab_fees: '💰 फीस कैलकुलेटर',
        tab_placements: '🚀 प्लेसमेंट ट्रैक',

        cat_btech: 'B.Tech (इंजीनियरिंग)',
        cat_mtech: 'M.Tech (पोस्ट ग्रेजुएट)',
        cat_management: 'MBA और MCA कोर्स',
        course_btech_title: 'B.Tech कोर्स (अंडरग्रेजुएट - 4 साल)',
        course_btech_desc: 'उद्योग की ज़रूरतों के अनुसार JNTUK ऑटोनॉमस सिलेबस। AP EAMCET काउंसलिंग कोड: QISE।',
        course_mtech_title: 'M.Tech कोर्स (पीजी - 2 साल)',
        course_mtech_desc: 'आधुनिक रिसर्च लैब, टेक्सास इंस्ट्रूमेंट्स सेंटर और गाइडेंस के साथ विशेष पढ़ाई।',
        course_mgmt_title: 'मैनेजमेंट और कंप्यूटर एप्लिकेशन',
        course_mgmt_desc: 'लीडरशिप, बिजनेस एनालिटिक्स और सॉफ्टवेयर डेवलपमेंट के लिए प्रोफेशनल डिग्री कोर्स।',

        tag_btech_cse: 'कंप्यूटर साइंस (CSE) - 240 सीटें',
        tag_btech_aiml: 'CSE - AI और मशीन लर्निंग - 180 सीटें',
        tag_btech_ds: 'CSE - डेटा साइंस - 120 सीटें',
        tag_btech_iot: 'CSE - IoT और साइबर सिक्योरिटी - 60 सीटें',
        tag_btech_it: 'इंफॉर्मेशन टेक्नोलॉजी (IT) - 120 सीटें',
        tag_btech_ece: 'इलेक्ट्रॉनिक्स और कम्युनिकेशन (ECE) - 180 सीटें',
        tag_btech_eee: 'इलेक्ट्रिकल और इलेक्ट्रॉनिक्स (EEE) - 60 सीटें',
        tag_btech_civil: 'सिविल इंजीनियरिंग - 60 सीटें',
        tag_btech_mech: 'मैकेनिकल इंजीनियरिंग - 60 सीटें',

        tag_mtech_cse: 'कंप्यूटर साइंस (CSE)',
        tag_mtech_vlsi: 'VLSI और एम्बेडेड सिस्टम्स',
        tag_mtech_pe: 'पावर इलेक्ट्रॉनिक्स और ड्राइव्स',
        tag_mtech_struct: 'स्ट्रक्चरल इंजीनियरिंग',
        tag_mtech_thermal: 'थर्मल इंजीनियरिंग',

        tag_mgmt_mba: 'MBA (HR, फाइनेंस, मार्केटिंग, सिस्टम्स)',
        tag_mgmt_mbah: 'MBA - हॉस्पिटल और हेल्थकेयर मैनेजमेंट',
        tag_mgmt_mca: 'MCA (कंप्यूटर एप्लिकेशन - 2 साल)',
        tag_mgmt_bca: 'BCA (कंप्यूटर एप्लिकेशन - 3 साल)',

        fee_calc_title: 'सालाना फीस कैलकुलेटर',
        fee_calc_sub: 'ट्यूशन फीस और हॉस्टल / बस सुविधा का कुल अनुमानित खर्च देखें।',
        fee_select_label: 'डिग्री और कोर्स चुनें',
        fee_opt_btech: 'B.Tech (रेगुलर / स्पेशलाइज़ेशन) - 4 साल',
        fee_opt_mtech: 'M.Tech (पोस्ट ग्रेजुएट) - 2 साल',
        fee_opt_mbamca: 'MBA / MCA प्रोफेशनल डिग्री - 2 साल',
        fee_hostel_check: 'हॉस्टल सुविधा (₹75,000/साल)',
        fee_bus_check: 'कॉलेज बस सुविधा (₹18,000/साल)',
        fee_row_tuition: 'ट्यूशन फीस (सालाना):',
        fee_row_hostel: 'हॉस्टल और मेस खर्च:',
        fee_row_bus: 'बस ट्रांसपोर्ट फीस:',
        fee_row_total: 'कुल अनुमानित सालाना खर्च:',
        schol_title: 'स्कॉलरशिप और आर्थिक मदद',
        schol_desc: 'योग्य छात्रों को सरकारी जगनन्ना विद्या दीवेना (JVD) योजना के तहत पूरी फीस वापस मिलती है।',
        schol_1: 'AP EAMCET कन्वीनर कोटा फीस छूट',
        schol_2: 'अच्छे EAMCET रैंक वाले छात्रों को मेरिट छूट',
        schol_3: 'नेशनल स्कॉलरशिप पोर्टल (NSP) सहायता',

        pl_track_title: 'प्लेसमेंट रिकॉर्ड',
        pl_track_desc: 'हर साल बड़ी कंपनियाँ कैंपस आकर छात्रों को नौकरी देती हैं।',
        pl_offers_val: '824 ऑफर',
        pl_offers_sub: 'पिछले बैच में मिले कुल ऑफर',
        pl_top_title: 'सबसे बड़ा पैकेज',
        pl_top_desc: 'प्रसिद्ध अंतरराष्ट्रीय मीडिया कंपनी DAZN द्वारा दिया गया।',
        pl_top_sub: 'सबसे ज़्यादा सैलरी पैकेज',

        gal_title_prefix: 'शानदार',
        gal_title_accent: 'कैंपस सुविधाएँ',
        gal_subtitle: 'आधुनिक लैब, डिजिटल लाइब्रेरी और खेल मैदानों वाला 13 एकड़ का हरा-भरा कैंपस।',
        gal_1: 'मुख्य प्रशासनिक भवन',
        gal_2: 'सेंट्रल लाइब्रेरी',
        gal_3: 'दीक्षांत समारोह',
        gal_4: 'स्मार्ट क्लासरूम',

        footer_desc: 'JNTUK से संबद्ध ऑटोनॉमस कॉलेज। NAAC A+ ग्रेड मान्यता। 1998 से बेहतर इंजीनियरिंग शिक्षा में समर्पित।',
        footer_quick: 'त्वरित लिंक',
        footer_about_qis: 'QISCET के बारे में',
        footer_programs: 'डिग्री कोर्स',
        footer_placement_cell: 'प्लेसमेंट सेल',
        footer_infra: 'कैंपस सुविधाएँ',
        footer_admissions: 'एडमिशन',
        footer_eamcet: 'EAMCET कोड: QISE',
        footer_mgmt_quota: 'मैनेजमेंट कोटा',
        footer_hostels: 'हॉस्टल और सुविधाएँ',
        footer_contact: 'संपर्क करें',
        footer_addr1: '📍 वेंगमुक्कापलेम, ओंगोल',
        footer_addr2: 'प्रकाशम ज़िला, AP - 523272',
        footer_rights: '© 2026 QIS कॉलेज ऑफ इंजीनियरिंग एंड टेक्नोलॉजी। सर्वाधिकार सुरक्षित।',
        footer_powered: 'संचालित:',
        footer_engine: 'QIS AI इंजन',

        chat_fab: '💬 QIS AI से पूछें',
        chat_subtitle: 'आपका AI साथी और कॉलेज गाइड',
        chat_lang_title: 'जवाब की भाषा चुनें',
        chat_lang_sub: 'अपनी पसंदीदा भाषा चुनें या ऑटो-डिटेक्ट पर छोड़ दें।',
        chat_greeting: 'नमस्ते! मैं **QIS AI** हूँ — QIS कॉलेज और दुनिया की हर जानकारी में मदद करने वाला आपका दोस्त! 🌟 आज मैं आपकी क्या मदद कर सकता हूँ?',
        chip_courses: 'B.Tech कोर्स',
        chip_fees: 'फीस',
        chip_placements: 'प्लेसमेंट',
        chip_hostel: 'हॉस्टल',
        chip_admissions: 'एडमिशन',
        chip_contact: 'संपर्क',
        chat_placeholder: 'शब्द (जैसे fee, python, placement) या सवाल लिखें...',
        chat_predict_label: '⚡ CHEKRO सुझाव:',
        chat_predict_hint: '(Tab ↹ दबाएँ या क्लिक करें)',
        chat_disclaimer: 'CHEKRO AI आर्किटेक्चर। निर्माता: चक्री।',

        about_badge: 'स्थापना 1998 · श्री निडामानूरी एजुकेशनल सोसाइटी',
        about_title_prefix: 'परिचय:',
        about_title_accent: 'QIS कॉलेज ऑफ इंजीनियरिंग और टेक्नोलॉजी',
        about_subtitle: 'ओंगोल, आंध्र प्रदेश में स्थित JNTUK ऑटोनॉमस इंजीनियरिंग कॉलेज, UGC मान्यता प्राप्त, AICTE अनुमोदित और NAAC A+ ग्रेड।',
        about_highlights_title: 'संस्थान की मुख्य बातें',
        about_h1_k: 'संबद्धता:',
        about_h1_v: 'JNTU काकीनाडा (UGC 2(f) और 12(B) ऑटोनॉमस)',
        about_h2_k: 'मान्यता:',
        about_h2_v: 'NAAC A+ ग्रेड, NBA मान्यता (CSE, ECE, EEE, Mech, IT), ISO 9001:2015',
        about_h3_k: 'NIRF रैंक:',
        about_h3_v: '201–300 रैंक बैंड (इंजीनियरिंग)',
        about_h4_k: 'AP EAPCET कोड:',
        about_h4_v: 'QISE / QISC',
        about_h5_k: 'कैंपस:',
        about_h5_v: 'पोंदूर रोड, ओंगोल पर 13+ एकड़ हरा-भरा Wi-Fi कैंपस',
        about_lead_title: 'नेतृत्व और संपर्क',
        about_l1_k: 'संस्थापक और चेयरमैन:',
        about_l1_v: 'श्री निडामानूरी नागेश्वर राव',
        about_l2_k: 'एग्जीक्यूटिव चेयरमैन:',
        about_l2_v: 'डॉ. N.S. कल्याण चक्रवर्ती',
        about_l3_k: 'सेक्रेटरी और करस्पोंडेंट:',
        about_l3_v: 'श्री N. सूर्य कल्याण चक्रवर्ती',
        about_l4_k: 'प्रिंसिपल:',
        about_l4_v: 'डॉ. Y.V. हनुमंत राव, M.Tech, Ph.D',
        about_l5_k: 'संपर्क:',
        about_l5_v: '+91 92464 19542 · principal@qiscet.edu.in',
        about_cta_title: 'एडमिशन या फीस के बारे में कोई सवाल है?',
        about_cta_desc: 'फीस जानने, कोर्स देखने या QIS AI से लाइव चैट करने के लिए पोर्टल पर वापस जाएँ।',
        about_cta_btn: '← पोर्टल पर वापस जाएँ'
    },

    ta: {
        logo_title: 'QIS கல்லூரி',
        logo_sub: 'பொறியியல் & தொழில்நுட்பம்',
        nav_overview: 'முகப்பு',
        nav_academics: 'படிப்புகள்',
        nav_placements: 'வேலைவாய்ப்பு',
        nav_campus: 'வளாகம்',
        nav_about: 'எங்களை பற்றி',
        theme_dark: 'டார்க்',
        theme_light: 'லைட்',
        theme_dark_title: 'டார்க் பயன்முறைக்கு மாறவும்',
        theme_light_title: 'லைட் பயன்முறைக்கு மாறவும்',
        badge_autonomous: 'NAAC A+ தன்னாட்சி',
        lang_btn_title: 'இணையதள மொழியைத் தேர்ந்தெடுக்கவும்',
        lang_dropdown_heading: 'இணையதள மொழியைத் தேர்ந்தெடுக்கவும்',

        hero_badge: '✨ JNTUK தன்னாட்சி & NAAC A+ அங்கீகாரம் பெற்ற வளாகம்',
        hero_title_line1: 'எதிர்கால பொறியாளர்களையும்',
        hero_title_line2: 'தலைவர்களையும் உருவாக்குகிறோம்',
        hero_desc: '1998-ல் ஒங்கோலில் தொடங்கப்பட்டது. QIS கல்லூரி சிறந்த பொறியியல் கல்வி, நவீன ஆராய்ச்சி ஆய்வகங்கள் மற்றும் ஆண்டுதோறும் 800+ வேலைவாய்ப்புகளை வழங்குகிறது.',
        hero_cta_chat: '💬 QIS AI உடன் பேசுங்கள்',
        hero_cta_explore: 'படிப்புகளைப் பார்க்க',
        stat_offers_lbl: 'வேலைவாய்ப்பு சலுகைகள்',
        stat_pkg_lbl: 'அதிகபட்ச சம்பள தொகுப்பு',
        stat_naac_lbl: 'NAAC தரம்',
        stat_code_lbl: 'AP EAMCET குறியீடு',

        portal_title_prefix: 'கல்வித் தகவல்',
        portal_title_accent: 'இணைய தளம்',
        portal_subtitle: 'B.Tech படிப்புகள், கட்டண விவரங்கள் மற்றும் வேலைவாய்ப்பு பதிவுகளை எளிதாகப் பாருங்கள்.',
        tab_courses: '📚 பட்டப் படிப்புகள்',
        tab_fees: '💰 கட்டணக் கணக்கீடு',
        tab_placements: '🚀 வேலைவாய்ப்பு',

        cat_btech: 'B.Tech (பொறியியல்)',
        cat_mtech: 'M.Tech (முதுநிலை)',
        cat_management: 'MBA & MCA படிப்புகள்',
        course_btech_title: 'B.Tech படிப்புகள் (இளநிலை - 4 ஆண்டுகள்)',
        course_btech_desc: 'தொழில்துறை தரத்திற்கு ஏற்ப JNTUK தன்னாட்சி பாடத்திட்டம். AP EAMCET குறியீடு: QISE.',
        course_mtech_title: 'M.Tech படிப்புகள் (முதுநிலை - 2 ஆண்டுகள்)',
        course_mtech_desc: 'நவீன ஆராய்ச்சி ஆய்வகங்கள், டெக்சாஸ் இன்ஸ்ட்ரூமென்ட்ஸ் மையம் மற்றும் வழிகாட்டலுடன் சிறப்புப் படிப்பு.',
        course_mgmt_title: 'மேலாண்மை & கணினி பயன்பாடுகள்',
        course_mgmt_desc: 'தலைமைத்துவம், வணிகப் பகுப்பாய்வு மற்றும் மென்பொருள் உருவாக்கத்திற்கான தொழில்முறைப் படிப்புகள்.',

        tag_btech_cse: 'கணினி அறிவியல் (CSE) - 240 இடங்கள்',
        tag_btech_aiml: 'CSE - AI & மெஷின் லேர்னிங் - 180 இடங்கள்',
        tag_btech_ds: 'CSE - டேட்டா சயின்ஸ் - 120 இடங்கள்',
        tag_btech_iot: 'CSE - IoT & சைபர் பாதுகாப்பு - 60 இடங்கள்',
        tag_btech_it: 'தகவல் தொழில்நுட்பம் (IT) - 120 இடங்கள்',
        tag_btech_ece: 'மின்னணு & தொடர்பு (ECE) - 180 இடங்கள்',
        tag_btech_eee: 'மின் & மின்னணு (EEE) - 60 இடங்கள்',
        tag_btech_civil: 'சிவில் பொறியியல் - 60 இடங்கள்',
        tag_btech_mech: 'மெக்கானிக்கல் பொறியியல் - 60 இடங்கள்',

        tag_mtech_cse: 'கணினி அறிவியல் (CSE)',
        tag_mtech_vlsi: 'VLSI & உட்பொதிக்கப்பட்ட அமைப்புகள்',
        tag_mtech_pe: 'பவர் எலக்ட்ரானிக்ஸ் & டிரைவ்ஸ்',
        tag_mtech_struct: 'கட்டமைப்பு பொறியியல்',
        tag_mtech_thermal: 'வெப்ப பொறியியல்',

        tag_mgmt_mba: 'MBA (HR, நிதி, சந்தைப்படுத்தல், சிஸ்டம்ஸ்)',
        tag_mgmt_mbah: 'MBA - மருத்துவமனை & சுகாதார மேலாண்மை',
        tag_mgmt_mca: 'MCA (கணினி பயன்பாடு - 2 ஆண்டுகள்)',
        tag_mgmt_bca: 'BCA (கணினி பயன்பாடு - 3 ஆண்டுகள்)',

        fee_calc_title: 'ஆண்டு கட்டணக் கணக்கீடு',
        fee_calc_sub: 'கல்விக் கட்டணம் மற்றும் விடுதி / பேருந்து வசதிகளின் மொத்த செலவைக் கணக்கிடுங்கள்.',
        fee_select_label: 'படிப்பைத் தேர்ந்தெடுக்கவும்',
        fee_opt_btech: 'B.Tech (பொது / சிறப்புப் பிரிவு) - 4 ஆண்டுகள்',
        fee_opt_mtech: 'M.Tech (முதுநிலை சிறப்பு) - 2 ஆண்டுகள்',
        fee_opt_mbamca: 'MBA / MCA தொழில்முறைப் படிப்புகள் - 2 ஆண்டுகள்',
        fee_hostel_check: 'விடுதி வசதி (₹75,000/ஆண்டு)',
        fee_bus_check: 'கல்லூரி பேருந்து வசதி (₹18,000/ஆண்டு)',
        fee_row_tuition: 'கல்விக் கட்டணம் (ஆண்டுக்கு):',
        fee_row_hostel: 'விடுதி & உணவு கட்டணம்:',
        fee_row_bus: 'பேருந்து கட்டணம்:',
        fee_row_total: 'மொத்த ஆண்டு செலவு மதிப்பீடு:',
        schol_title: 'உதவித்தொகை & நிதி உதவி',
        schol_desc: 'தகுதியுள்ள மாணவர்களுக்கு அரசு ஜகனன்னா வித்யா தீவெனா (JVD) திட்டத்தின் கீழ் முழுக் கட்டணமும் திருப்பி வழங்கப்படும்.',
        schol_1: 'AP EAMCET கன்வீனர் ஒதுக்கீடு கட்டணச் சலுகை',
        schol_2: 'சிறந்த EAMCET தரவரிசை மாணவர்களுக்கு சலுகைகள்',
        schol_3: 'தேசிய உதவித்தொகை போர்டல் (NSP) உதவி',

        pl_track_title: 'வேலைவாய்ப்பு சாதனை',
        pl_track_desc: 'ஆண்டுதோறும் முன்னணி நிறுவனங்கள் வந்து மாணவர்களைத் தேர்ந்தெடுக்கின்றன.',
        pl_offers_val: '824 சலுகைகள்',
        pl_offers_sub: 'சமீபத்திய தொகுப்பில் கிடைத்தவை',
        pl_top_title: 'அதிகபட்ச சம்பள தொகுப்பு',
        pl_top_desc: 'பன்னாட்டு ஊடக நிறுவனமான DAZN வழங்கியது.',
        pl_top_sub: 'உயர்ந்த ஆண்டு சம்பளம்',

        gal_title_prefix: 'சிறந்த',
        gal_title_accent: 'வளாக வசதிகள்',
        gal_subtitle: 'நவீன ஆய்வகங்கள், டிஜிட்டல் நூலகம் மற்றும் விளையாட்டு மைதானம் கொண்ட 13 ஏக்கர் பசுமை வளாகம்.',
        gal_1: 'முக்கிய நிர்வாக கட்டிடம்',
        gal_2: 'மத்திய நூலகம்',
        gal_3: 'பட்டமளிப்பு விழா',
        gal_4: 'ஸ்மார்ட் வகுப்பறைகள்',

        footer_desc: 'JNTUK கீழ் தன்னாட்சி கல்லூரி. NAAC A+ தரம் பெற்றது. 1998 முதல் தரமான பொறியியல் கல்வியை வழங்கி வருகிறது.',
        footer_quick: 'விரைவு இணைப்புகள்',
        footer_about_qis: 'QISCET பற்றி',
        footer_programs: 'பட்டப் படிப்புகள்',
        footer_placement_cell: 'வேலைவாய்ப்பு பிரிவு',
        footer_infra: 'வளாக வசதிகள்',
        footer_admissions: 'சேர்க்கை',
        footer_eamcet: 'EAMCET குறியீடு: QISE',
        footer_mgmt_quota: 'மேலாண்மை ஒதுக்கீடு',
        footer_hostels: 'விடுதி & வசதிகள்',
        footer_contact: 'தொடர்பு கொள்ள',
        footer_addr1: '📍 வெங்கமுக்கபாலம், ஒங்கோல்',
        footer_addr2: 'பிரகாசம் மாவட்டம், AP - 523272',
        footer_rights: '© 2026 QIS பொறியியல் மற்றும் தொழில்நுட்பக் கல்லூரி. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
        footer_powered: 'வழங்குபவர்:',
        footer_engine: 'QIS AI இன்ஜின்',

        chat_fab: '💬 QIS AI-யிடம் கேளுங்கள்',
        chat_subtitle: 'உதவியாளர் & கல்லூரி வழிகாட்டி',
        chat_lang_title: 'பதில் மொழியைத் தேர்ந்தெடுக்கவும்',
        chat_lang_sub: 'உங்களுக்குப் பிடித்த மொழியைத் தேர்ந்தெடுக்கவும் அல்லது தானாகவே கண்டறிய விடவும்.',
        chat_greeting: 'வணக்கம்! நான் **QIS AI** — QIS கல்லூரி தகவல்கள் மற்றும் உலகின் எந்தக் கேள்விக்கும் உதவும் உங்கள் நண்பன்! 🌟 இன்று உங்களுக்கு நான் எவ்வாறு உதவ முடியும்?',
        chip_courses: 'B.Tech படிப்புகள்',
        chip_fees: 'கட்டணம்',
        chip_placements: 'வேலைவாய்ப்பு',
        chip_hostel: 'விடுதி',
        chip_admissions: 'சேர்க்கை',
        chip_contact: 'தொடர்பு',
        chat_placeholder: 'சொல் (எ.கா: fee, python, placement) அல்லது கேள்வியை தட்டச்சு செய்க...',
        chat_predict_label: '⚡ CHEKRO பரிந்துரை:',
        chat_predict_hint: '(Tab ↹ அழுத்தவும் அல்லது கிளிக் செய்யவும்)',
        chat_disclaimer: 'CHEKRO AI அமைப்பு. உருவாக்கியவர்: சக்ரி.',

        about_badge: 'நிறுவப்பட்டது 1998 · ஸ்ரீ நிடமானூரி கல்வி சங்கம்',
        about_title_prefix: 'எங்களை பற்றி:',
        about_title_accent: 'QIS பொறியியல் மற்றும் தொழில்நுட்பக் கல்லூரி',
        about_subtitle: 'ஆந்திரப் பிரதேசம் ஒங்கோலில் உள்ள JNTUK தன்னாட்சி பொறியியல் கல்லூரி. UGC அங்கீகாரம், AICTE ஒப்புதல் மற்றும் NAAC A+ தரம் பெற்றது.',
        about_highlights_title: 'கல்லூரி சிறப்பம்சங்கள்',
        about_h1_k: 'இணைப்பு:',
        about_h1_v: 'JNTU காக்கிநாடா (UGC 2(f) & 12(B) தன்னாட்சி)',
        about_h2_k: 'அங்கீகாரங்கள்:',
        about_h2_v: 'NAAC A+ தரம், NBA அங்கீகாரம் (CSE, ECE, EEE, Mech, IT), ISO 9001:2015',
        about_h3_k: 'NIRF தரம்:',
        about_h3_v: '201–300 தரவரிசை (பொறியியல்)',
        about_h4_k: 'AP EAPCET குறியீடு:',
        about_h4_v: 'QISE / QISC',
        about_h5_k: 'வளாகம்:',
        about_h5_v: 'பொந்தூர் சாலை, ஒங்கோலில் 13+ ஏக்கர் Wi-Fi வளாகம்',
        about_lead_title: 'தலைமை & தொடர்பு',
        about_l1_k: 'நிறுவனர் & தலைவர்:',
        about_l1_v: 'ஸ்ரீ நிடமானூரி நாகேஸ்வர ராவ்',
        about_l2_k: 'செயல் தலைவர்:',
        about_l2_v: 'டாக்டர் N.S. கல்யாண் சக்ரவர்த்தி',
        about_l3_k: 'செயலாளர் & தொடர்பாளர்:',
        about_l3_v: 'ஸ்ரீ N. சூர்ய கல்யாண் சக்ரவர்த்தி',
        about_l4_k: 'முதல்வர்:',
        about_l4_v: 'டாக்டர் Y.V. அனுமந்த ராவ், M.Tech, Ph.D',
        about_l5_k: 'தொடர்பு:',
        about_l5_v: '+91 92464 19542 · principal@qiscet.edu.in',
        about_cta_title: 'சேர்க்கை அல்லது கட்டணம் குறித்து கேள்விகள் உள்ளதா?',
        about_cta_desc: 'கட்டணத்தைக் கணக்கிட, படிப்புகளைப் பார்க்க அல்லது QIS AI உடன் பேச போர்டலுக்குத் திரும்பவும்.',
        about_cta_btn: '← போர்டலுக்குத் திரும்புக'
    },

    kn: {
        logo_title: 'QIS ಕಾಲೇಜು',
        logo_sub: 'ಇಂಜಿನಿಯರಿಂಗ್ & ಟೆಕ್',
        nav_overview: 'ಮುಖಪುಟ',
        nav_academics: 'ಕೋರ್ಸ್‌ಗಳು',
        nav_placements: 'ಪ್ಲೇಸ್‌ಮೆಂಟ್',
        nav_campus: 'ಕ್ಯಾಂಪಸ್',
        nav_about: 'ನಮ್ಮ ಬಗ್ಗೆ',
        theme_dark: 'ಡಾರ್ಕ್',
        theme_light: 'ಲೈಟ್',
        theme_dark_title: 'ಡಾರ್ಕ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ',
        theme_light_title: 'ಲೈಟ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ',
        badge_autonomous: 'NAAC A+ ಸ್ವಾಯತ್ತ',
        lang_btn_title: 'ವೆಬ್‌ಸೈಟ್ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        lang_dropdown_heading: 'ವೆಬ್‌ಸೈಟ್ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',

        hero_badge: '✨ JNTUK ಸ್ವಾಯತ್ತ ಮತ್ತು NAAC A+ ಮಾನ್ಯತೆ ಪಡೆದ ಕ್ಯಾಂಪಸ್',
        hero_title_line1: 'ಭವಿಷ್ಯದ ಇಂಜಿನಿಯರ್‌ಗಳು',
        hero_title_line2: 'ಮತ್ತು ನಾಯಕರನ್ನು ರೂಪಿಸುತ್ತಿದ್ದೇವೆ',
        hero_desc: '1998ರಲ್ಲಿ ಒಂಗೋಲ್‌ನಲ್ಲಿ ಸ್ಥಾಪಿತವಾಯಿತು. QIS ಕಾಲೇಜು ಉತ್ತಮ ಇಂಜಿನಿಯರಿಂಗ್ ಶಿಕ್ಷಣ, ಆಧುನಿಕ ಸಂಶೋಧನಾ ಲ್ಯಾಬ್‌ಗಳು ಮತ್ತು ಪ್ರತಿ ವರ್ಷ 800+ ಉದ್ಯೋಗ ಅವಕಾಶಗಳನ್ನು ನೀಡುತ್ತದೆ.',
        hero_cta_chat: '💬 QIS AI ಜೊತೆ ಮಾತನಾಡಿ',
        hero_cta_explore: 'ಕೋರ್ಸ್‌ಗಳನ್ನು ನೋಡಿ',
        stat_offers_lbl: 'ಕ್ಯಾಂಪಸ್ ಉದ್ಯೋಗ ಆಫರ್‌ಗಳು',
        stat_pkg_lbl: 'ಅತಿ ಹೆಚ್ಚು ಪ್ಯಾಕೇಜ್',
        stat_naac_lbl: 'NAAC ಗ್ರೇಡ್',
        stat_code_lbl: 'AP EAMCET ಕೋಡ್',

        portal_title_prefix: 'ಇಂಟರಾಕ್ಟಿವ್ ಶೈಕ್ಷಣಿಕ',
        portal_title_accent: 'ಮಾಹಿತಿ ಪೋರ್ಟಲ್',
        portal_subtitle: 'B.Tech ಕೋರ್ಸ್‌ಗಳು, ಶುಲ್ಕದ ವಿವರಗಳು ಮತ್ತು ಪ್ಲೇಸ್‌ಮೆಂಟ್ ದಾಖಲೆಗಳನ್ನು ಸುಲಭವಾಗಿ ನೋಡಿ.',
        tab_courses: '📚 ಪದವಿ ಕೋರ್ಸ್‌ಗಳು',
        tab_fees: '💰 ಶುಲ್ಕ ಲೆಕ್ಕಾಚಾರ',
        tab_placements: '🚀 ಪ್ಲೇಸ್‌ಮೆಂಟ್‌ಗಳು',

        cat_btech: 'B.Tech (ಇಂಜಿನಿಯರಿಂಗ್)',
        cat_mtech: 'M.Tech (ಸ್ನಾತಕೋತ್ತರ)',
        cat_management: 'MBA ಮತ್ತು MCA ಕೋರ್ಸ್‌ಗಳು',
        course_btech_title: 'B.Tech ಕೋರ್ಸ್‌ಗಳು (ಪದವಿ - 4 ವರ್ಷಗಳು)',
        course_btech_desc: 'ಕೈಗಾರಿಕಾ ಅಗತ್ಯಗಳಿಗೆ ತಕ್ಕ JNTUK ಸ್ವಾಯತ್ತ ಪಠ್ಯಕ್ರಮ. AP EAMCET ಕೋಡ್: QISE.',
        course_mtech_title: 'M.Tech ಕೋರ್ಸ್‌ಗಳು (ಸ್ನಾತಕೋತ್ತರ - 2 ವರ್ಷಗಳು)',
        course_mtech_desc: 'ಆಧುನಿಕ ಸಂಶೋಧನಾ ಲ್ಯಾಬ್‌ಗಳು, ಟೆಕ್ಸಾಸ್ ಇನ್‌ಸ್ಟ್ರುಮೆಂಟ್ಸ್ ಕೇಂದ್ರ ಮತ್ತು ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ವಿಶೇಷ ಅಧ್ಯಯನ.',
        course_mgmt_title: 'ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ಅಪ್ಲಿಕೇಶನ್ಸ್',
        course_mgmt_desc: 'ನಾಯಕತ್ವ, ಬಿಸಿನೆಸ್ ಅನಲಿಟಿಕ್ಸ್ ಮತ್ತು ಸಾಫ್ಟ್‌ವೇರ್ ಅಭಿವೃದ್ಧಿಗಾಗಿ ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳು.',

        tag_btech_cse: 'ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ (CSE) - 240 ಸೀಟುಗಳು',
        tag_btech_aiml: 'CSE - AI ಮತ್ತು ಮೆಷಿನ್ ಲರ್ನಿಂಗ್ - 180 ಸೀಟುಗಳು',
        tag_btech_ds: 'CSE - ಡೇಟಾ ಸೈನ್ಸ್ - 120 ಸೀಟುಗಳು',
        tag_btech_iot: 'CSE - IoT ಮತ್ತು ಸೈಬರ್ ಸೆಕ್ಯುರಿಟಿ - 60 ಸೀಟುಗಳು',
        tag_btech_it: 'ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ (IT) - 120 ಸೀಟುಗಳು',
        tag_btech_ece: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಮತ್ತು ಕಮ್ಯುನಿಕೇಶನ್ (ECE) - 180 ಸೀಟುಗಳು',
        tag_btech_eee: 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ (EEE) - 60 ಸೀಟುಗಳು',
        tag_btech_civil: 'ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್ - 60 ಸೀಟುಗಳು',
        tag_btech_mech: 'ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್ - 60 ಸೀಟುಗಳು',

        tag_mtech_cse: 'ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ (CSE)',
        tag_mtech_vlsi: 'VLSI ಮತ್ತು ಎಂಬೆಡೆಡ್ ಸಿಸ್ಟಮ್ಸ್',
        tag_mtech_pe: 'ಪವರ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಮತ್ತು ಡ್ರೈವ್ಸ್',
        tag_mtech_struct: 'ಸ್ಟ್ರಕ್ಚರಲ್ ಇಂಜಿನಿಯರಿಂಗ್',
        tag_mtech_thermal: 'ಥರ್ಮಲ್ ಇಂಜಿನಿಯರಿಂಗ್',

        tag_mgmt_mba: 'MBA (HR, ಫೈನಾನ್ಸ್, ಮಾರ್ಕೆಟಿಂಗ್, ಸಿಸ್ಟಮ್ಸ್)',
        tag_mgmt_mbah: 'MBA - ಆಸ್ಪತ್ರೆ ಮತ್ತು ಆರೋಗ್ಯ ನಿರ್ವಹಣೆ',
        tag_mgmt_mca: 'MCA (ಕಂಪ್ಯೂಟರ್ ಅಪ್ಲಿಕೇಶನ್ಸ್ - 2 ವರ್ಷ)',
        tag_mgmt_bca: 'BCA (ಕಂಪ್ಯೂಟರ್ ಅಪ್ಲಿಕೇಶನ್ಸ್ - 3 ವರ್ಷ)',

        fee_calc_title: 'ವಾರ್ಷಿಕ ಶುಲ್ಕ ಲೆಕ್ಕಾಚಾರ',
        fee_calc_sub: 'ಬೋಧನಾ ಶುಲ್ಕ ಮತ್ತು ಹಾಸ್ಟೆಲ್ / ಬಸ್ ಸೌಲಭ್ಯಗಳ ಅಂದಾಜು ವೆಚ್ಚ ನೋಡಿ.',
        fee_select_label: 'ಕೋರ್ಸ್ ಆಯ್ಕೆಮಾಡಿ',
        fee_opt_btech: 'B.Tech (ರೆಗ್ಯುಲರ್ / ಸ್ಪೆಷಲೈಜೇಶನ್) - 4 ವರ್ಷ',
        fee_opt_mtech: 'M.Tech (ಸ್ನಾತಕೋತ್ತರ) - 2 ವರ್ಷ',
        fee_opt_mbamca: 'MBA / MCA ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳು - 2 ವರ್ಷ',
        fee_hostel_check: 'ಹಾಸ್ಟೆಲ್ ಸೌಲಭ್ಯ (₹75,000/ವರ್ಷ)',
        fee_bus_check: 'ಕಾಲೇಜು ಬಸ್ ಸೌಲಭ್ಯ (₹18,000/ವರ್ಷ)',
        fee_row_tuition: 'ಬೋಧನಾ ಶುಲ್ಕ (ವರ್ಷಕ್ಕೆ):',
        fee_row_hostel: 'ಹಾಸ್ಟೆಲ್ ಮತ್ತು ಊಟದ ವೆಚ್ಚ:',
        fee_row_bus: 'ಬಸ್ ಪ್ರಯಾಣ ಶುಲ್ಕ:',
        fee_row_total: 'ಒಟ್ಟು ಅಂದಾಜು ವಾರ್ಷಿಕ ವೆಚ್ಚ:',
        schol_title: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಆರ್ಥಿಕ ನೆರವು',
        schol_desc: 'ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸರ್ಕಾರದ ಜಗನನ್ನ ವಿದ್ಯಾ ದೀವೆನ (JVD) ಯೋಜನೆಯಡಿ ಸಂಪೂರ್ಣ ಶುಲ್ಕ ಮರುಪಾವತಿ ಲಭ್ಯವಿದೆ.',
        schol_1: 'AP EAMCET ಕನ್ವೀನರ್ ಕೋಟಾ ಶುಲ್ಕ ರಿಯಾಯಿತಿಗಳು',
        schol_2: 'ಉತ್ತಮ EAMCET ರಾಂಕ್ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮೆರಿಟ್ ರಿಯಾಯಿತಿ',
        schol_3: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP) ನೆರವು',

        pl_track_title: 'ಪ್ಲೇಸ್‌ಮೆಂಟ್ ದಾಖಲೆ',
        pl_track_desc: 'ಪ್ರತಿ ವರ್ಷ ದೊಡ್ಡ ಕಂಪನಿಗಳು ಕ್ಯಾಂಪಸ್‌ಗೆ ಬಂದು ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡುತ್ತಿವೆ.',
        pl_offers_val: '824 ಆಫರ್‌ಗಳು',
        pl_offers_sub: 'ಇತ್ತೀಚಿನ ಬ್ಯಾಚ್‌ನಲ್ಲಿ ಪಡೆದ ಆಫರ್‌ಗಳು',
        pl_top_title: 'ಅತಿ ಹೆಚ್ಚು ಪ್ಯಾಕೇಜ್',
        pl_top_desc: 'ಅಂತಾರಾಷ್ಟ್ರೀಯ ಮಾಧ್ಯಮ ಸಂಸ್ಥೆ DAZN ನೀಡಿದ ಆಫರ್.',
        pl_top_sub: 'ಅತ್ಯಧಿಕ ವಾರ್ಷಿಕ ವೇತನ',

        gal_title_prefix: 'ಅತ್ಯುತ್ತಮ',
        gal_title_accent: 'ಕ್ಯಾಂಪಸ್ ಸೌಲಭ್ಯಗಳು',
        gal_subtitle: 'ಆಧುನಿಕ ಲ್ಯಾಬ್‌ಗಳು, ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯ ಮತ್ತು ಕ್ರೀಡಾ ಮೈದಾನವಿರುವ 13 ಎಕರೆ ಹಸಿರು ಕ್ಯಾಂಪಸ್.',
        gal_1: 'ಮುಖ್ಯ ಆಡಳಿತ ಕಟ್ಟಡ',
        gal_2: 'ಕೇಂದ್ರ ಗ್ರಂಥಾಲಯ',
        gal_3: 'ಪದವಿ ಪ್ರದಾನ ಸಮಾರಂಭ',
        gal_4: 'ಸ್ಮಾರ್ಟ್ ತರಗತಿಗಳು',

        footer_desc: 'JNTUK ಅಡಿಯಲ್ಲಿ ಸ್ವಾಯತ್ತ ಕಾಲೇಜು. NAAC A+ ಗ್ರೇಡ್ ಮಾನ್ಯತೆ. 1998ರಿಂದ ಉತ್ತಮ ಇಂಜಿನಿಯರಿಂಗ್ ಶಿಕ್ಷಣ ನೀಡುತ್ತಿದೆ.',
        footer_quick: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
        footer_about_qis: 'QISCET ಬಗ್ಗೆ',
        footer_programs: 'ಪದವಿ ಕೋರ್ಸ್‌ಗಳು',
        footer_placement_cell: 'ಪ್ಲೇಸ್‌ಮೆಂಟ್ ವಿಭಾಗ',
        footer_infra: 'ಕ್ಯಾಂಪಸ್ ಸೌಲಭ್ಯಗಳು',
        footer_admissions: 'ಪ್ರವೇಶ',
        footer_eamcet: 'EAMCET ಕೋಡ್: QISE',
        footer_mgmt_quota: 'ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಕೋಟಾ',
        footer_hostels: 'ಹಾಸ್ಟೆಲ್ ಮತ್ತು ಸೌಲಭ್ಯಗಳು',
        footer_contact: 'ಸಂಪರ್ಕಿಸಿ',
        footer_addr1: '📍 ವೆಂಗಮುಕ್ಕಪಾಲಂ, ಒಂಗೋಲ್',
        footer_addr2: 'ಪ್ರಕಾಶಂ ಜಿಲ್ಲೆ, AP - 523272',
        footer_rights: '© 2026 QIS ಕಾಲೇಜ್ ಆಫ್ ಇಂಜಿನಿಯರಿಂಗ್ ಅಂಡ್ ಟೆಕ್ನಾಲಜಿ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
        footer_powered: 'ನಡೆಸುವವರು:',
        footer_engine: 'QIS AI ಎಂಜಿನ್',

        chat_fab: '💬 QIS AI ಕೇಳಿ',
        chat_subtitle: 'ಸಹಾಯಕ ಮತ್ತು ಕಾಲೇಜು ಮಾರ್ಗದರ್ಶಿ',
        chat_lang_title: 'ಉತ್ತರ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        chat_lang_sub: 'ನಿಮಗೆ ಬೇಕಾದ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಆಟೋ-ಡಿಟೆಕ್ಟ್‌ನಲ್ಲಿ ಬಿಡಿ.',
        chat_greeting: 'ನಮಸ್ಕಾರ! ನಾನು **QIS AI** — QIS ಕಾಲೇಜು ಮಾಹಿತಿ ಮತ್ತು ಯಾವುದೇ ಪ್ರಶ್ನೆಗೆ ಸುಲಭವಾಗಿ ಉತ್ತರಿಸುವ ನಿಮ್ಮ ಸ್ನೇಹಪರ AI ಸಹಾಯಕ! 🌟 ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
        chip_courses: 'B.Tech ಕೋರ್ಸ್‌ಗಳು',
        chip_fees: 'ಶುಲ್ಕ',
        chip_placements: 'ಪ್ಲೇಸ್‌ಮೆಂಟ್',
        chip_hostel: 'ಹಾಸ್ಟೆಲ್',
        chip_admissions: 'ಪ್ರವೇಶ',
        chip_contact: 'ಸಂಪರ್ಕ',
        chat_placeholder: 'ಪದ (ಉದಾ: fee, python, placement) ಅಥವಾ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ...',
        chat_predict_label: '⚡ CHEKRO ಸಲಹೆ:',
        chat_predict_hint: '(Tab ↹ ಒತ್ತಿ ಅಥವಾ ಕ್ಲಿಕ್ ಮಾಡಿ)',
        chat_disclaimer: 'CHEKRO AI ವಿನ್ಯಾಸ. ನಿರ್ಮಾಪಕರು: ಚಕ್ರಿ.',

        about_badge: 'ಸ್ಥಾಪನೆ 1998 · ಶ್ರೀ ನಿಡಮಾನೂರಿ ಶೈಕ್ಷಣಿಕ ಸಂಸ್ಥೆ',
        about_title_prefix: 'ನಮ್ಮ ಬಗ್ಗೆ:',
        about_title_accent: 'QIS ಕಾಲೇಜ್ ಆಫ್ ಇಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಟೆಕ್ನಾಲಜಿ',
        about_subtitle: 'ಆಂಧ್ರಪ್ರದೇಶದ ಒಂಗೋಲ್‌ನಲ್ಲಿರುವ JNTUK ಸ್ವಾಯತ್ತ ಇಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜು. UGC ಮಾನ್ಯತೆ, AICTE ಅನುಮೋದನೆ ಮತ್ತು NAAC A+ ಗ್ರೇಡ್ ಹೊಂದಿದೆ.',
        about_highlights_title: 'ಕಾಲೇಜಿನ ಪ್ರಮುಖಾಂಶಗಳು',
        about_h1_k: 'ಸಂಯೋಜನೆ:',
        about_h1_v: 'JNTU ಕಾಕಿನಾಡ (UGC 2(f) & 12(B) ಸ್ವಾಯತ್ತ)',
        about_h2_k: 'ಮಾನ್ಯತೆಗಳು:',
        about_h2_v: 'NAAC A+ ಗ್ರೇಡ್, NBA ಮಾನ್ಯತೆ (CSE, ECE, EEE, Mech, IT), ISO 9001:2015',
        about_h3_k: 'NIRF ಶ್ರೇಣಿ:',
        about_h3_v: '201–300 ರಾಂಕ್ ಬ್ಯಾಂಡ್ (ಇಂಜಿನಿಯರಿಂಗ್)',
        about_h4_k: 'AP EAPCET ಕೋಡ್:',
        about_h4_v: 'QISE / QISC',
        about_h5_k: 'ಕ್ಯಾಂಪಸ್:',
        about_h5_v: 'ಪೊಂದೂರು ರಸ್ತೆ, ಒಂಗೋಲ್‌ನಲ್ಲಿ 13+ ಎಕರೆ Wi-Fi ಕ್ಯಾಂಪಸ್',
        about_lead_title: 'ನಾಯಕತ್ವ ಮತ್ತು ಸಂಪರ್ಕ',
        about_l1_k: 'ಸ್ಥಾಪಕರು & ಅಧ್ಯಕ್ಷರು:',
        about_l1_v: 'ಶ್ರೀ ನಿಡಮಾನೂರಿ ನಾಗೇಶ್ವರ ರಾವ್',
        about_l2_k: 'ಕಾರ್ಯನಿರ್ವಾಹಕ ಅಧ್ಯಕ್ಷರು:',
        about_l2_v: 'ಡಾ. N.S. ಕಲ್ಯಾಣ್ ಚಕ್ರವರ್ತಿ',
        about_l3_k: 'ಕಾರ್ಯದರ್ಶಿ & ಕರೆಸ್ಪಾಂಡೆಂಟ್:',
        about_l3_v: 'ಶ್ರೀ N. ಸೂರ್ಯ ಕಲ್ಯಾಣ್ ಚಕ್ರವರ್ತಿ',
        about_l4_k: 'ಪ್ರಾಂಶುಪಾಲರು:',
        about_l4_v: 'ಡಾ. Y.V. ಹನುಮಂತ ರಾವ್, M.Tech, Ph.D',
        about_l5_k: 'ಸಂಪರ್ಕ:',
        about_l5_v: '+91 92464 19542 · principal@qiscet.edu.in',
        about_cta_title: 'ಪ್ರವೇಶ ಅಥವಾ ಶುಲ್ಕದ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?',
        about_cta_desc: 'ಶುಲ್ಕ ಲೆಕ್ಕಹಾಕಲು, ಕೋರ್ಸ್ ನೋಡಲು ಅಥವಾ QIS AI ಜೊತೆ ಮಾತನಾಡಲು ಪೋರ್ಟಲ್‌ಗೆ ಹಿಂತಿರುಗಿ.',
        about_cta_btn: '← ಪೋರ್ಟಲ್‌ಗೆ ಹಿಂತಿರುಗಿ'
    }
};

let currentSiteLang = 'en';

function getSiteLang() {
    try {
        const saved = localStorage.getItem(SITE_LANG_STORAGE_KEY);
        if (saved && SITE_TRANSLATIONS[saved]) return saved;
    } catch (e) { }
    return 'en';
}

function tSite(key) {
    const dict = SITE_TRANSLATIONS[currentSiteLang] || SITE_TRANSLATIONS.en;
    return dict[key] !== undefined ? dict[key] : (SITE_TRANSLATIONS.en[key] || key);
}

function renderSiteLangDropdown() {
    const dropdown = document.getElementById('siteLangDropdown');
    if (!dropdown) return;

    dropdown.innerHTML = `<div class="site-lang-dropdown-title">${tSite('lang_dropdown_heading')}</div>` +
        SITE_LANGUAGES.map(lang => {
            const active = lang.code === currentSiteLang;
            return `<button type="button" class="site-lang-option ${active ? 'active' : ''}" role="option" aria-selected="${active}" onclick="selectSiteLanguage('${lang.code}')">
                <span class="site-lang-opt-flag">${lang.flag}</span>
                <span class="site-lang-opt-text">
                    <span class="site-lang-opt-native">${lang.native}</span>
                    <span class="site-lang-opt-sub">${lang.word} · ${lang.english}</span>
                </span>
                ${active ? '<span class="site-lang-check">✓</span>' : ''}
            </button>`;
        }).join('');
}

function applySiteLanguage(langCode, syncChatbot = true) {
    currentSiteLang = SITE_TRANSLATIONS[langCode] ? langCode : 'en';
    try {
        localStorage.setItem(SITE_LANG_STORAGE_KEY, currentSiteLang);
    } catch (e) { }

    document.documentElement.setAttribute('lang', currentSiteLang);
    document.documentElement.setAttribute('data-site-lang', currentSiteLang);

    // Update text content bindings
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = tSite(key);
    });

    // Update placeholder bindings
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.setAttribute('placeholder', tSite(key));
    });

    // Update title tooltip bindings
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        el.setAttribute('title', tSite(key));
    });

    // Re-render active course category pane in the selected language
    if (typeof selectCourseCategory === 'function' && document.getElementById('coursesDetailPane')) {
        const activeCat = window.currentCourseCategory || 'btech';
        const activeBtn = document.querySelector(`.categories-sidebar .sidebar-btn[data-cat="${activeCat}"]`);
        selectCourseCategory(activeCat, activeBtn);
    }

    // Re-render dropdown active indicator
    renderSiteLangDropdown();

    // Sync chatbot language & initial welcome message seamlessly when user switches site language
    if (syncChatbot && typeof selectLanguageMode === 'function') {
        const langObj = SITE_LANGUAGES.find(l => l.code === currentSiteLang);
        if (langObj) {
            const targetChatCode = currentSiteLang === 'en' ? 'auto' : langObj.chatCode;
            selectLanguageMode(targetChatCode);
        }
        if (Array.isArray(window.chatMessages) || typeof chatMessages !== 'undefined') {
            if (typeof chatMessages !== 'undefined' && chatMessages.length === 1 && chatMessages[0].role === 'assistant') {
                chatMessages[0].content = tSite('chat_greeting');
                if (typeof hasRenderedInitial !== 'undefined' && hasRenderedInitial && typeof rerenderAllMessages === 'function') {
                    rerenderAllMessages();
                }
            }
        }
    }
}

function toggleSiteLangDropdown(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    const dropdown = document.getElementById('siteLangDropdown');
    const btn = document.getElementById('siteLangBtn');
    if (!dropdown || !btn) return;
    const isOpen = dropdown.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) renderSiteLangDropdown();
}

function closeSiteLangDropdown() {
    const dropdown = document.getElementById('siteLangDropdown');
    const btn = document.getElementById('siteLangBtn');
    if (dropdown) dropdown.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
}

function selectSiteLanguage(langCode) {
    applySiteLanguage(langCode, true);
    closeSiteLangDropdown();
}

// Initialize on DOM ready + outside click / Esc dismissal
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        currentSiteLang = getSiteLang();
        renderSiteLangDropdown();
        applySiteLanguage(currentSiteLang, currentSiteLang !== 'en');
    });

    document.addEventListener('click', (e) => {
        const switcher = document.getElementById('siteLangSwitcher');
        if (switcher && !switcher.contains(e.target)) {
            closeSiteLangDropdown();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSiteLangDropdown();
    });
}
