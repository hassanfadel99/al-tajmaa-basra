/**
 * البوابة الإلكترونية - تجمع شباب الشريعة (مديرية البصرة)
 * ملف script.js الكامل (V66)
 */

// ==================== 1. الإعدادات العامة والمساعدات ====================
const $ = id => document.getElementById(id);
const show = id => $(id)?.classList.remove('hidden');
const hide = id => $(id)?.classList.add('hidden');
const switchScreen = (from, to) => { hide(from); show(to); };
const normDigits = s => String(s ?? '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();

const GAS_API_URL = "https://script.google.com/macros/s/AKfycbw4fzCqQInf-Z7Zxui9mfPuj2k_DpOK6ut9kXFOIgnqdl-epib3bofSSbiVfWq7c3o77Q/exec";
const FORMS_API_URL = "https://script.google.com/macros/s/AKfycbzhHhpQmX3xA1rsgCT1qjhwCBsm2GJ2jBZQbUY0k520sjaZPhyGk4J2PPIN92nMP9TxAA/exec";
const PLANNING_API_URL = "https://script.google.com/macros/s/AKfycbwoJV14PO7534srW2JDmGSSIKilVDciZr--8ktV2q0uLfhOMA6Yw-XE21pSYw9bvoZW5g/exec";
const MEMBERS_API_URL = "https://script.google.com/macros/s/AKfycbwwddZMrqD36AsizpqbEBfdzL5giQ6Arc9S75zAyz0qcxB03i7SA9DD-OeF0nGVIxFs/exec";
const GAS_AI_URL = "https://script.google.com/macros/s/AKfycbzTY_WSn1M5R_n8pU-OqTAH52v2xz-DkXa0bKKZ2-kq1c-Njf8jxR4sfAtt9F11KxAA/exec";
const MEDIA_EVAL_API_URL = "https://script.google.com/macros/s/AKfycbzUS_nMwBcB6JnxngbEHJPj5B2NAZtusx9C48GolCGzf1s0KugVDuz7sas08PExlPI/exec";
const FORM_ATTENDANCE_API_URL = "https://script.google.com/macros/s/AKfycbwfdwDc5a_L-O7H8l_7B55xgLQHXAGjfWN9FXl_Jkd9eS4bb26U9ySV9Iva-A-zRr0/exec";
const TELEGRAM_AUTH_GAS_URL = "https://script.google.com/macros/s/AKfycbyA3Az1PTayC7E2fTP1LgiZGIqkN4bn8tVFrE96FibULvRAHZhji0gUbwaG80KYyGk/exec";
const TELEGRAM_BOT_USERNAME = "login_tajmaa_bot";

const LOGO_TAJAMMU = "https://i.ibb.co/N2BJ7Srb/N2BJ7Srb.jpg";
const LOGO_SCOUTS = "https://i.ibb.co/DfsfqRP8/IMG-20260604-182014-169.png";
const CHART_COLORS = ['#E63946','#1D3557','#2A9D8F','#E9C46A','#F4A261','#9C89B8','#0077B6','#D90429','#00B4D8','#8338EC','#38B000','#FF006E','#FFBE0B','#3A0CA3','#06D6A0','#118AB2','#073B4C','#7209B7','#4CC9F0','#F15BB5'];

// ربط داخلي لرموز خلايا جدول التقييم الإعلامي (B1..U1) - لا يظهر في الواجهة
const MEDIA_CELL_ALIASES = {
    B1: ["ابا الحسن العلواني","ابو الحسن العلواني","ابا الحسن قصي","ابو الحسن قصي","ابا الحسن","ابو الحسن","ابوالحسن"],
    C1: ["احمد احسان","أحمد إحسان"],
    D1: ["حبيب البطاط","حبيب عبد الامير","حبيب عبدالامير","حبيب عبد الأمير","سيد حبيب","ابو ياسمين"],
    E1: ["حسين يحيى","حسين يحيي"],
    F1: ["حمزه محمد","حمزة محمد"],
    G1: ["شبيب عبد الأمير","شبيب عبد الامير","شبيب عبدالامير","سيد شبيب","شبيب"],
    H1: ["ضياء علاء","ضياء الخفاجي","ضياء علاء الخفاجي"],
    I1: ["علي العواجي","علي العوجي","علي عبد الحسين","علي عبدالحسين"],
    J1: ["علي عبد القادر","علي عبدالقادر","علي عبد القادر سلمان","علي قادر"],
    K1: ["علي محسن البطاط","علي محسن"],
    L1: ["فرحان الحيدري","فرحان فلاح","سيد فرحان"],
    M1: ["كرار ازريع ماطر","كرار أزريع ماطر","كرار ازريع","كرار أزريع","كرار ازيع","ابو سعيد","ابو غزل"],
    N1: ["كرار عبد الحسين","كرار عبدالحسين"],
    O1: ["مازن السوداني","مازن"],
    P1: ["محمد بشير","محمد بشير الحلفي"],
    Q1: ["محمد تقي"],
    R1: ["محمد نوري"],
    S1: ["منتظر الحساني","منتظر حزام","منتضر حزام","منتظر حازم","منتضر حازم"],
    T1: ["وليد خالد","وليد خالد الحيدري","سيد وليد","ابو باقر"],
    U1: ["ياسين البطاط","ياسين مهدي"]
};

const ARABIC_MONTHS_MAP = [
    ['كانون الثاني','يناير','الأول','الاول'], ['شباط','فبراير','الثاني'], ['آذار','اذار','مارس','الثالث'],
    ['نيسان','أبريل','ابريل','الرابع'], ['أيار','ايار','مايو','الخامس'], ['حزيران','يونيو','السادس'],
    ['تموز','يوليو','السابع'], ['آب','اب','أغسطس','اغسطس','الثامن'], ['أيلول','ايلول','سبتمبر','التاسع'],
    ['تشرين الأول','تشرين الاول','أكتوبر','اكتوبر','العاشر'], ['تشرين الثاني','نوفمبر','الحادي عشر'], ['كانون الأول','كانون الاول','ديسمبر','الثاني عشر']
];

function getStatsLabels(type) {
    const isScouts = type === 'scouts';
    return {
        isScouts,
        orgFullName: isScouts ? 'جمعية كشافة الإمام الحسين (ع) - مفوضية البصرة' : 'تجمع شباب الشريعة - مديرية البصرة',
        shortOrg: isScouts ? 'الكشافة' : 'التجمع',
        entityPlural: isScouts ? 'الأفرقة' : 'المؤسسات',
        entitySingle: isScouts ? 'فرقة' : 'مؤسسة',
        entityDefSingle: isScouts ? 'الفرقة' : 'المؤسسة',
        kaderTitle: isScouts ? 'قادة وكادر الكشافة' : 'كادر التجمع',
        logo: isScouts ? LOGO_SCOUTS : LOGO_TAJAMMU
    };
}

function parseMonthYearFromText(text, fallbackYear = null) {
    const s = normDigits(text);
    if (!s) return null;
    const ymd = s.match(/(20\d{2})[-/\.](\d{1,2})(?:[-/\.]\d{1,2})?/);
    if (ymd && +ymd[2] >= 1 && +ymd[2] <= 12) return { year: +ymd[1], month: +ymd[2] };
    const dmy = s.match(/(?:\d{1,2}[-/\.])?(\d{1,2})[-/\.](20\d{2})/);
    if (dmy && +dmy[1] >= 1 && +dmy[1] <= 12) return { year: +dmy[2], month: +dmy[1] };
    const arNum = s.match(/شهر\s*(\d{1,2})\s*[-–ـ\/]?\s*(?:لسنة|سنة)?\s*(20\d{2})?/);
    if (arNum && +arNum[1] >= 1 && +arNum[1] <= 12) {
        const y = arNum[2] ? +arNum[2] : (s.match(/20\d{2}/) ? +s.match(/20\d{2}/)[0] : fallbackYear);
        if (y) return { year: y, month: +arNum[1] };
    }
    const ym = s.match(/20\d{2}/), dy = ym ? +ym[0] : fallbackYear;
    if (dy) {
        for (let i = 0; i < ARABIC_MONTHS_MAP.length; i++) {
            if (ARABIC_MONTHS_MAP[i].some(m => s.includes(m))) return { year: dy, month: i + 1 };
        }
    }
    return null;
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(e => console.log('PWA Error:', e)));
}

if (typeof Chart !== 'undefined') {
    Chart.defaults.devicePixelRatio = 3;
    Chart.register({
        id: 'centerText',
        beforeDraw(chart) {
            const cfg = chart.config.options.plugins.centerText;
            if (!cfg || chart.config.type !== 'doughnut' || !chart.chartArea) return;
            const { ctx, chartArea: a } = chart;
            ctx.save();
            ctx.fillStyle = cfg.color || "#0B132B";
            ctx.textBaseline = "middle"; ctx.textAlign = "center";
            const lines = cfg.text.split("\n"), fs = Math.min(Math.max((a.bottom - a.top) / 10, 16), 28);
            ctx.font = `bold ${fs}px 'Segoe UI', Tahoma, sans-serif`;
            const step = fs * 1.25, startY = (a.top + a.bottom) / 2 - ((lines.length - 1) * step / 2);
            lines.forEach((l, i) => ctx.fillText(l, (a.left + a.right) / 2, startY + i * step));
            ctx.restore();
        }
    });
}

Object.assign(window, {
    MEMBERS_DATABASE: {}, _sessionAdminPass: "", _statsAutoSyncTimer: null, _lastDataSignature: "",
    SESSION_LEARNED_ALIASES: {}, globalAdminMode: false, currentActiveAlias: "",
    fetchedAttendanceLogs: [], groupedAttendanceData: {},
    allFormsData: { tajammu: [], scouts: [], planning: [] }, isFormsFetching: false,
    currentFormView: { type: '', index: 0 }, currentFormsGroups: {}, currentPdfFileName: "ملف.pdf",
    _currentArchiveType: '', _currentArchiveYear: '', _currentArchiveMonth: '', _currentArchiveOrg: '', _yearsFormsMap: {},
    overallFormsChartInstance: null, formsTrendChartInstance: null, kaderParticipationChartInstance: null, centralKaderParticipationChartInstance: null,
    mediaEvalChartInstance: null, _mediaEvalViewState: { level: 'years', year: null, month: null },
    lastParticipationStats: null, lastCentralParticipationStats: null, currentStatsContext: { scope: 'yearly', type: 'tajammu', monthKey: null },
    currentSummaryYear: null, isSummaryAutoFlip: false,
    pdfSlideState: { pdfDoc: null, pageNum: 1, timer: null, isRendering: false },
    pptDownloadController: { isCancelled: false, timer: null, finishTimer: null, iframe: null, resolvedUrl: null },
    aiSessions: [], currentAiSessionId: null, pendingAiImage: null, _isAiSending: false,
    _mediaEvalRawCache: null
});
try { localStorage.removeItem('tajammu_ai_learned_aliases'); } catch {}

window.IDENTITY_GROUPS = [
    { canonical: "علاء سلام", aliases: ["علاء سلام","ابو كيان","أبو كيان","ابا كيان","أبا كيان"] },
    { canonical: "صباح فاضل", aliases: ["صباح فاضل","صباح فاضل جاسم","صباح جاسم","حسن فاضل","حسن العوجي","حسن العواجي","ابو فهد","أبو فهد","ابا فهد","أبا فهد","حسن فاضل العوجي","حسن فاضل العواجي","حسن فاضل جاسم","حسن فاضل جاس","حسن فاضل جاسم العوجي"] },
    { canonical: "مرتضى عبد النبي", aliases: ["مرتضى عبد النبي","مرتضى عبدالنبي","مرتظى عبد النبي","ابو سراج","أبو سراج","ابا سراج","أبا سراج"] },
    { canonical: "ابو الحسن", aliases: ["ابو الحسن","أبو الحسن","ابا الحسن","أبا الحسن","ابوالحسن","أبوالحسن","ابا الحسن العلواني","ابو الحسن العلواني","ابا الحسن قصي"] },
    { canonical: "حبيب عبد الامير", aliases: ["حبيب عبد الامير","حبيب عبدالامير","حبيب عبد الأمير","سيد حبيب","السيد حبيب","ابو ياسمين","أبو ياسمين","ابا ياسمين","حبيب البطاط"] },
    { canonical: "كرار ازريع ماطر", aliases: ["كرار ازريع ماطر","كرار أزريع ماطر","كرار ازريع","كرار أزريع","كرار ازيع","كرار أزيع","كرار زريع","ابو سعيد","أبو سعيد","ابا سعيد","ابو غزل","أبو غزل","ابا غزل"] },
    { canonical: "علي عبد القادر سلمان", aliases: ["علي عبد القادر سلمان","علي عبدالقادر سلمان","علي عبد القادر","علي عبدالقادر","علي قادر"] },
    { canonical: "علي عبد الحسين", aliases: ["علي عبد الحسين","علي عبدالحسين","علي العواجي","علي العوجي"] },
    { canonical: "علي محسن", aliases: ["علي محسن","علي محسن البطاط"] },
    { canonical: "ضياء علاء", aliases: ["ضياء علاء","ضياء الخفاجي","ضياء علاء الخفاجي"] },
    { canonical: "فرحان فلاح", aliases: ["فرحان فلاح","فرحان الحيدري","سيد فرحان","السيد فرحان"] },
    { canonical: "وليد خالد", aliases: ["وليد خالد","وليد خالد الحيدري","سيد وليد","السيد وليد","ابو باقر","أبو باقر","ابا باقر"] },
    { canonical: "شبيب", aliases: ["شبيب","شبيب عبد الامير","شبيب عبد الأمير","سيد شبيب","السيد شبيب"] },
    { canonical: "منتظر حزام", aliases: ["منتظر حزام","منتضر حزام","منتظر حازم","منتضر حازم","منتظر الحساني"] },
    { canonical: "ياسين مهدي", aliases: ["ياسين مهدي","ياسين البطاط"] }
];

const SOCIAL_LINKS = {
    tajammu: [
        { name: "فيسبوك", url: "https://www.facebook.com/share/1CvehBKNWt/" },
        { name: "انستغرام", url: "https://www.instagram.com/sharia.youth.assembly?igsh=aTdpaXE1YmtjeWIx" },
        { name: "تليغرام", url: "https://t.me/Shabab_alshariaa" },
        { name: "تيك توك", url: "https://www.tiktok.com/@c1cck?_r=1&_t=ZS-96ufheasgNA" }
    ],
    scouts: [
        { name: "فيسبوك", url: "https://www.facebook.com/share/18X5vdwQMA/" },
        { name: "انستغرام", url: "https://www.instagram.com/scouts_imam.hussein?igsh=MTM4YnMxeHJpNDRsYw==" },
        { name: "تليغرام", url: "https://t.me/Shabab_alshariaa" },
        { name: "تيك توك", url: "https://www.tiktok.com/@11hf11?_r=1&_t=ZS-96ufsWWZvcK" }
    ],
    trend: [{ name: "حساب تيك توك الرسمي", url: "https://www.tiktok.com/@2.ca?_r=1&_t=ZS-96ufxHesNW8" }]
};

const SUMMARY_LINKS = {
    '2023': { slideId: '1xaZNs-LKX1T2EEjxvbUVsvKjECNPlwAK', pdfId: '1ITbn0tDaNQWpine_73DrZQKoYNBvSR2b', pdfPreview: 'https://drive.google.com/file/d/1ITbn0tDaNQWpine_73DrZQKoYNBvSR2b/preview', pptExport: 'https://docs.google.com/presentation/d/1xaZNs-LKX1T2EEjxvbUVsvKjECNPlwAK/export/pptx', isLargeFile: false },
    '2024': { slideId: '1gFq4Gaeu-8Fjh-OccRdiLnGJWmDqVb4z', pdfId: '1Cv0mmXUddcM_aIEZCG2pLJOEejDzUtpB', pdfPreview: 'https://drive.google.com/file/d/1Cv0mmXUddcM_aIEZCG2pLJOEejDzUtpB/preview', pptExport: 'https://drive.usercontent.google.com/download?id=1gFq4Gaeu-8Fjh-OccRdiLnGJWmDqVb4z&export=download&confirm=t', isLargeFile: true },
    '2025': { slideId: '1SKjtGXdEzIA-AInkF9qthLALxEfVCWoU', pdfId: '12qr3XjspgwhyCaF_QNh40zvDs6mH-428', pdfPreview: 'https://drive.google.com/file/d/12qr3XjspgwhyCaF_QNh40zvDs6mH-428/preview', pptExport: 'https://docs.google.com/presentation/d/1SKjtGXdEzIA-AInkF9qthLALxEfVCWoU/export/pptx', isLargeFile: false }
};

// ==================== 2. Firebase ومنشورات فيسبوك ====================
let database = null;
try {
    if (typeof firebase !== 'undefined') {
        if (!firebase.apps.length) firebase.initializeApp({
            apiKey: "AIzaSyA1CLxZWbrQq6XhbIZH63u65jFSok-zGYI", authDomain: "altjmaa.firebaseapp.com",
            databaseURL: "https://altjmaa-default-rtdb.firebaseio.com", projectId: "altjmaa",
            storageBucket: "altjmaa.firebasestorage.app", messagingSenderId: "440726604865",
            appId: "1:440726604865:web:5ac3b9060edf0c1743cac0", measurementId: "G-P2ZVSD1YV8"
        });
        database = firebase.database();
    }
} catch (e) { console.error("Firebase Error:", e); }

window.loadFbPosts = function() {
    const container = $('facebookSliderContainer'), wrapper = $('fbWrapper');
    if (!database) return;
    database.ref("settings/facebook/urls").once("value").then(snap => {
        if (!snap.exists()) return;
        const urls = Array.isArray(snap.val()) ? snap.val() : Object.values(snap.val());
        if (!urls.length) return;
        if (wrapper) wrapper.innerHTML = urls.map(u => {
            let clean = String(u).trim().replace('//m.facebook.com', '//www.facebook.com').replace('//l.facebook.com', '//www.facebook.com');
            if (clean.includes('/share/')) clean = clean.split('?')[0];
            return `<div class="swiper-slide"><div class="fb-post" data-href="${clean}" data-width="100%" data-show-text="true"></div></div>`;
        }).join('');
        if (container) container.style.display = 'block';
        if (typeof Swiper !== 'undefined') new Swiper(".mySwiper", { spaceBetween: 20, autoHeight: true, observer: true, observeParents: true, grabCursor: true, autoplay: { delay: 4000, disableOnInteraction: false }, pagination: { el: ".swiper-pagination", clickable: true } });
        if (typeof FB !== 'undefined') FB.XFBML.parse();
    }).catch(e => console.log("FB Fetch Error:", e));
};

// ==================== 3. أدوات التنسيق والواجهة وPWA ====================
window.safeString = v => v ? String(v).trim() : "";

window.parseImageUrl = window.parseImgBBUrl = function(url) {
    const u = window.safeString(url);
    if (!u || u === "-") return "";
    if (u.includes("drive.google.com")) {
        const m = u.match(/[-\w]{25,}/);
        return m ? `https://drive.google.com/uc?export=view&id=${m[0]}` : u;
    }
    if (/\.(jpeg|jpg|gif|png|webp)(\?.*)?$/i.test(u)) return u;
    if (u.includes("ibb.co/") && !u.includes("i.ibb.co/")) {
        const id = u.split("ibb.co/")[1]?.replace(/\//g, '').split('?')[0];
        if (id) return `https://i.ibb.co/${id}/${id}.jpg`;
    }
    return u;
};

window.parseDocString = str => (!str || str === "-" || !String(str).trim()) ? [] :
    String(str).split('|').map(s => s.trim()).filter(Boolean).map(item => {
        const m = item.match(/(.*?)\((.*?)\s*-\s*(.*?)\)/);
        return m ? { title: m[1].trim(), doc: m[2].trim(), date: m[3].trim() } : { title: item, doc: "", date: "" };
    });

window.transformSheetData = function(row, rowIdx) {
    const clean = {};
    for (let k in row) clean[String(k).trim()] = row[k];
    const find = kws => { for (let k in clean) if (kws.some(w => k.includes(w))) return clean[k]; return ""; };
    const rawDate = String(find(["تولد","تاريخ"]) || "-");
    const stdKws = ["رمز","كود","خلية","خليه","cell","id","الاسم","تولد","تاريخ","هاتف","تحصيل","دراسي","أم","الام","حالة","حاله","اجتماعية","أبناء","ابناء","صورة","صوره","درايف","مهارات","دورات","عسكرية","عسكريه","أسلحة","اسلحة","سكن","نوع","سابق","حالي","عمل","مسؤوليات","انضباطي","عقوبات","شكر"];
    const basic = [
        { label: "التولد", val: rawDate.includes("T") ? rawDate.split("T")[0] : rawDate },
        { label: "رقم الهاتف", val: find(["هاتف"]) || "-" },
        { label: "التحصيل الدراسي", val: find(["تحصيل","دراسي"]) || "-" },
        { label: "اسم الأم", val: find(["أم","الام"]) || "-" },
        { label: "الحالة الاجتماعية", val: find(["حالة","حاله","اجتماعية"]) || "-" },
        { label: "أسماء الأبناء", val: find(["أبناء","ابناء"]) || "-" }
    ];
    for (let k in clean) if (k && !stdKws.some(w => k.toLowerCase().includes(w)) && clean[k] !== undefined && clean[k] !== "" && String(clean[k]).trim() !== "-") basic.push({ label: k, val: clean[k] });

    const codeVal = normDigits(find(["رمز العضو","رمز","كود"]) || "-");
    const cellVal = normDigits(find(["رمز الخلية","خلية التقييم","خلية","خليه","cell","Cell"]) || clean._cell || "").toUpperCase();
    return {
        code: codeVal || "-",
        cellRef: cellVal,
        rowIndex: clean._row || clean.rowIndex || (typeof rowIdx === 'number' ? rowIdx + 2 : ""),
        fullName: window.safeString(find(["الاسم"])) || "عضو بدون اسم",
        avatar: window.parseImageUrl(clean["رابط الصورة"] || clean["الصورة"] || find(["صورة","صوره","avatar"])),
        drive: find(["درايف","drive"]) || "", basic,
        skills: [{ label: "الدورات", val: find(["دورات","مهارات"]) || "-" }, { label: "دورة عسكرية", val: find(["عسكرية","عسكريه"]) || "-" }, { label: "إجادة الأسلحة", val: find(["أسلحة","اسلحة"]) || "-" }],
        housing: [{ label: "معلومات السكن", val: find(["سكن حالي","السكن"]) || "-" }, { label: "نوع السكن", val: find(["نوع السكن","ملك"]) || "-" }, { label: "العنوان السابق", val: find(["سابق"]) || "-" }],
        work: window.parseDocString(find(["عمل","مسؤوليات"])),
        punishments: window.parseDocString(find(["انضباطي","عقوبات"])),
        awards: window.parseDocString(find(["شكر"]))
    };
};

window.getNiceLoaderHtml = msg => `
    <div class="panel-card saji-border text-center" style="grid-column:1/-1;padding:40px 20px;margin:15px auto;width:100%;max-width:480px;display:flex;flex-direction:column;align-items:center;gap:16px;background:var(--panel-bg);box-shadow:0 8px 25px rgba(0,0,0,0.08);">
        <div style="width:44px;height:44px;border:4px solid rgba(0,180,216,0.2);border-top-color:var(--gold);border-radius:50%;animation:sajiSpin 0.9s linear infinite;"></div>
        <h4 class="primary-title" style="margin:0;font-size:1.05rem;color:var(--text-main);">${msg}</h4>
        <p style="margin:0;font-size:0.83rem;color:var(--text-muted);">يرجى الانتظار لحظات لمزامنة البيانات السحابية...</p>
        <style>@keyframes sajiSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}</style>
    </div>`;

window.cleanChildrenNames = function(str) {
    if (!str || str === "-") return "لا يوجد";
    return str.split(/[،,]/).map(p => {
        const w = p.replace(/^\s*\d+[-–]\s*/, '').trim().split(/\s+/);
        let first = (w[0] === 'شاه' && w[1] === 'زنان') ? 'شاه زنان' : (w[0] || '');
        return first.replace(/[\(\)\d]/g, '').trim();
    }).filter(Boolean).join(" و ");
};

window.showNotification = msg => { const t = $('toastNotification'); if (!t) return; t.innerText = msg; show('toastNotification'); setTimeout(() => hide('toastNotification'), 3000); };
window.handleImageError = img => { img.classList.add('hidden'); img.nextElementSibling?.classList.remove('hidden'); };
window.toggleSystemTheme = () => {
    const isLight = document.body.classList.toggle('light-mode');
    if ($('themeCheckbox')) $('themeCheckbox').checked = !isLight;
    window.showNotification(isLight ? "تم تفعيل الوضع النهاري" : "تم تفعيل الوضع الليلي");
    if (!$('chartsScreen')?.classList.contains('hidden')) window.renderAnalyticsCharts();
};
window.showProgressBar = t => { $('progressTitle').innerText = t || "جاري التصدير..."; window.updateProgressBar(0); show('progressOverlay'); };
window.updateProgressBar = p => { $('progressBarFill').style.width = p + "%"; $('progressText').innerText = p + "%"; };
window.hideProgressBar = () => hide('progressOverlay');

let deferredPrompt;
const installBtn = $('installAppBtn');
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; show('installAppBtn'); });
installBtn?.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    if ((await deferredPrompt.userChoice).outcome === 'accepted') hide('installAppBtn');
    deferredPrompt = null;
});
window.addEventListener('appinstalled', () => { hide('installAppBtn'); window.showNotification("تم تثبيت التطبيق بنجاح!"); });

// ==================== 4. المزامنة الحية والمصادقة والتنقل ====================
window.computeCurrentDataSignature = () => {
    const db = window.MEMBERS_DATABASE || {};
    const membersSig = Object.keys(db).sort().map(name => {
        const u = db[name] || {};
        const status = window.isMemberInactive(name, u) ? 'R' : 'G';
        const basicSig = (u.basic || []).map(b => `${b.label}=${b.val}`).join(',');
        const skillsSig = (u.skills || []).map(s => `${s.label}=${s.val}`).join(',');
        const houseSig = (u.housing || []).map(h => `${h.label}=${h.val}`).join(',');
        const workSig = (u.work || []).map(w => `${w.title}|${w.doc}|${w.date}`).join(',');
        const punSig = (u.punishments || []).map(p => `${p.title}|${p.doc}|${p.date}`).join(',');
        const awSig = (u.awards || []).map(a => `${a.title}|${a.doc}|${a.date}`).join(',');
        return `${name}[${status}]:${basicSig};${skillsSig};${houseSig};${workSig};${punSig};${awSig}`;
    }).join('||');
    return `${membersSig}__T:${(window.allFormsData.tajammu || []).length}__S:${(window.allFormsData.scouts || []).length}`;
};

window.refreshMembersDatabaseSilently = async function() {
    if (!window._sessionAdminPass) return false;
    try {
        const res = await (await fetch(`${MEMBERS_API_URL}?action=adminLogin&password=${encodeURIComponent(window._sessionAdminPass)}&t=${Date.now()}`)).json();
        if (res.success && Array.isArray(res.data)) {
            const db = {};
            res.data.forEach((r, idx) => { const t = window.transformSheetData(r, idx); db[t.fullName] = t; });
            window.MEMBERS_DATABASE = db;
            window._membersLastSyncedAt = new Date();
            return true;
        }
    } catch {}
    return false;
};

window.refreshFormsDataSilently = async function() {
    try {
        const d = await (await fetch(`${FORMS_API_URL}?t=${Date.now()}`)).json();
        if (!d.error) { window.allFormsData.tajammu = d.tajammu || []; window.allFormsData.scouts = d.scouts || []; return true; }
    } catch {}
    return false;
};

async function checkAndApplyLiveUpdates() {
    const isStats = !$('formsStatsScreen')?.classList.contains('hidden');
    const isKader = !$('adminKaderListScreen')?.classList.contains('hidden');
    const isCharts = !$('chartsScreen')?.classList.contains('hidden');
    if (!isStats && !isKader && !isCharts) return;

    await Promise.all([window.refreshMembersDatabaseSilently(), isStats ? window.refreshFormsDataSilently() : Promise.resolve()]);
    const sig = window.computeCurrentDataSignature();
    if (sig !== window._lastDataSignature) {
        window._lastDataSignature = sig;
        if (isKader) window.buildAdminKaderButtons();
        if (isCharts) {
            window.renderAnalyticsCharts();
            window.showNotification("🔄 تم تحديث إحصائيات الكوادر تلقائياً بعد تعديل السجل");
        }
        if (isStats && window.currentStatsContext?.type) {
            const { scope, type, monthKey } = window.currentStatsContext;
            window.rebuildCurrentFormsGroups(type);
            window.renderFormsCharts(scope, type, monthKey);
        }
    } else if (isCharts) {
        window.updateChartsSyncTimestamp?.();
    }
}
window.startAutoLiveStatsWatcher = () => {
    clearInterval(window._statsAutoSyncTimer);
    window._lastDataSignature = window.computeCurrentDataSignature();
    window._statsAutoSyncTimer = setInterval(checkAndApplyLiveUpdates, 25000);
};
window.addEventListener('focus', checkAndApplyLiveUpdates);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkAndApplyLiveUpdates(); });

const setStatusErr = (el, msg, isErr) => { el.innerText = msg; el.style.color = isErr ? "var(--error)" : "var(--gold)"; el.classList.remove('hidden'); };

window._failedPortalAttempts = { main: 0, admin: 0, member: 0 };

window.reportSuspiciousLoginAttempts = function(area, count) {
    const saved = window.getSavedTelegramUser?.();
    if (!saved || !saved.id || !TELEGRAM_AUTH_GAS_URL) return;
    fetch(TELEGRAM_AUTH_GAS_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
            action: 'reportFailedAttempt',
            userId: saved.id,
            fullName: saved.full_name || '',
            username: saved.username ? '@' + saved.username : 'لا يوجد',
            phone: saved.phone || '',
            area: area,
            attempts: count
        })
    }).catch(() => {});
};

window.handleMainLogin = async function() {
    const u = window.safeString($('username').value), p = window.safeString($('password').value), err = $('loginError');
    setStatusErr(err, "جاري التحقق من السيرفر... ⏳", false);
    if (typeof window.verifyTelegramSessionAlive === 'function') {
        const sessionOk = await window.verifyTelegramSessionAlive(false);
        if (!sessionOk) return;
    }
    try {
        const res = await (await fetch(`${MEMBERS_API_URL}?action=mainLogin&username=${encodeURIComponent(u)}&password=${encodeURIComponent(p)}`)).json();
        if (res.success) {
            window._failedPortalAttempts.main = 0;
            hide('loginError'); switchScreen('loginScreen', 'dashboardScreen'); window.startTelegramSessionWatcher?.(); window.loadFbPosts?.();
        } else {
            window._failedPortalAttempts.main++;
            if (window._failedPortalAttempts.main >= 3) window.reportSuspiciousLoginAttempts('بوابة الدخول الرئيسية', window._failedPortalAttempts.main);
            setStatusErr(err, "⚠️ " + (res.message || "معلومات الدخول غير صحيحة!"), true);
        }
    } catch { setStatusErr(err, "⚠️ خطأ في الاتصال بالسيرفر!", true); }
};

window.submitAdminPassword = async function() {
    const p = window.safeString($('adminPasswordInput').value), err = $('modalAdminError');
    setStatusErr(err, "جاري جلب البيانات من السحابة... ⏳", false);
    if (typeof window.verifyTelegramSessionAlive === 'function') {
        const sessionOk = await window.verifyTelegramSessionAlive(false);
        if (!sessionOk) return;
    }
    try {
        const res = await (await fetch(`${MEMBERS_API_URL}?action=adminLogin&password=${encodeURIComponent(p)}&t=${Date.now()}`)).json();
        if (res.success) {
            window._failedPortalAttempts.admin = 0;
            window._sessionAdminPass = p; window.closeAdminPasswordModal(); window.globalAdminMode = true;
            window.MEMBERS_DATABASE = {};
            res.data.forEach((r, idx) => { const t = window.transformSheetData(r, idx); window.MEMBERS_DATABASE[t.fullName] = t; });
            window.startAutoLiveStatsWatcher();
            window.navigateTo('adminScreen');
        } else {
            window._failedPortalAttempts.admin++;
            if (window._failedPortalAttempts.admin >= 3) window.reportSuspiciousLoginAttempts('رمز الإدارة المركزية', window._failedPortalAttempts.admin);
            setStatusErr(err, "⚠️ " + (res.message || "الرمز الإداري غير صحيح!"), true);
        }
    } catch { setStatusErr(err, "⚠️ خطأ في الاتصال بقاعدة البيانات!", true); }
};

window.submitDirectCode = async function() {
    const typed = window.safeString($('directMemberCodeInput').value), err = $('directModalCodeError');
    setStatusErr(err, "جاري التحقق من الرمز... ⏳", false);
    if (typeof window.verifyTelegramSessionAlive === 'function') {
        const sessionOk = await window.verifyTelegramSessionAlive(false);
        if (!sessionOk) return;
    }
    try {
        const res = await (await fetch(`${MEMBERS_API_URL}?action=memberLogin&code=${encodeURIComponent(typed)}&t=${Date.now()}`)).json();
        if (res.success) {
            window._failedPortalAttempts.member = 0;
            window.closeDirectCodeModal(); window.globalAdminMode = false;
            const t = window.transformSheetData(res.data);
            if (!t.code || t.code === "-") t.code = normDigits(typed);
            window.MEMBERS_DATABASE = { [t.fullName]: t };
            window.currentActiveAlias = t.fullName;
            window.displayMemberCardData(t.fullName);
        } else {
            window._failedPortalAttempts.member++;
            if (window._failedPortalAttempts.member >= 3) window.reportSuspiciousLoginAttempts('الرمز السري للكادر', window._failedPortalAttempts.member);
            setStatusErr(err, "⚠️ " + (res.message || "الرمز غير صحيح!"), true);
        }
    } catch { setStatusErr(err, "⚠️ فشل الاتصال بالسيرفر!", true); }
};

window.handleLogout = () => {
    ['dashboardScreen','sidebarPanel'].forEach(hide); show('loginScreen');
    $('username').value = ''; $('password').value = '';
    window.MEMBERS_DATABASE = {}; window._sessionAdminPass = ""; window.SESSION_LEARNED_ALIASES = {}; window._mediaEvalRawCache = null;
    clearInterval(window._statsAutoSyncTimer);
};
window.toggleSidebar = s => s ? show('sidebarPanel') : hide('sidebarPanel');
window.openSidebarSection = s => { window.toggleSidebar(false); hide('dashboardScreen'); if (s === 'about') show('aboutView'); };
window.returnToDashboardFromSidebar = id => switchScreen(id, 'dashboardScreen');
window.navigateTo = id => { switchScreen('dashboardScreen', id); window.verifyTelegramSessionAlive?.(true); };
window.goBackToDashboard = () => {
    ['adminScreen','activitiesScreen','socialScreen','adminKaderListScreen','attendanceLogsScreen','formsCategoryScreen','formsMonthsScreen','formsListScreen','chartsScreen','formsStatsScreen','mediaCentralScreen','annualSummariesScreen','summaryPresentationScreen','mediaEvalAdminScreen','geminiFullScreen'].forEach(hide);
    window.stopPdfAutoSlideShow?.();
    if ($('summarySlideIframe')) $('summarySlideIframe').src = '';
    show('dashboardScreen');
};
window.openDirectCodeModal = () => { hide('sidebarPanel'); hide('dashboardScreen'); $('directMemberCodeInput').value = ''; hide('directModalCodeError'); show('directCodeModal'); };
window.closeDirectCodeModal = () => switchScreen('directCodeModal', 'dashboardScreen');
window.openAdminPasswordModal = () => { hide('sidebarPanel'); $('adminPasswordInput').value = ''; hide('modalAdminError'); show('adminPasswordModal'); };
window.closeAdminPasswordModal = () => hide('adminPasswordModal');
window.openAdminKaderView = async () => {
    switchScreen('adminScreen', 'adminKaderListScreen'); window.buildAdminKaderButtons();
    if (await window.refreshMembersDatabaseSilently() && !$('adminKaderListScreen').classList.contains('hidden')) window.buildAdminKaderButtons();
};
window.goBackToAdminScreen = () => switchScreen('adminKaderListScreen', 'adminScreen');

// ==================== 5. سجل الكادر والملف الشخصي + قائمة «تقييمي» ====================
window.isMemberInactive = function(alias, memberObj) {
    const norm = String(alias).replace(/[أإآ]/g, 'ا').trim();
    if (['علي احمد', 'محمد يعرب'].some(n => norm.includes(n))) return true;
    const stopWords = ['منتهي','متوقف','ترك العمل','منسحب','انهاء','أحمر','احمر','مجمد'];
    return Boolean(memberObj?.basic?.some(b => stopWords.some(w => String(b.val || '').includes(w))));
};

window.buildAdminKaderButtons = function() {
    const container = $('adminAliasesContainer');
    if (!container) return;
    container.innerHTML = '';
    if (!$('kaderCustomStyles')) {
        const st = document.createElement('style'); st.id = 'kaderCustomStyles';
        st.textContent = `#adminAliasesContainer.names-square-grid{grid-template-columns:repeat(auto-fill,minmax(105px,1fr))!important;gap:6px!important;margin-top:15px}.kader-card-btn{display:flex!important;align-items:center!important;justify-content:center!important;padding:6px 8px!important;border-radius:6px!important;cursor:pointer;transition:transform .15s,filter .15s!important;text-align:center;min-height:32px!important}.kader-card-btn:hover{transform:translateY(-2px);filter:brightness(1.12)}.kader-active{background:rgba(16,185,129,.16)!important;border:1.5px solid #10b981!important}.kader-inactive{background:rgba(239,68,68,.16)!important;border:1.5px solid #ef4444!important}.kader-name-text{font-size:.78rem;font-weight:700;line-height:1.25;word-break:break-word}.kader-active .kader-name-text{color:#10b981}.kader-inactive .kader-name-text{color:#ef4444}body.light-mode .kader-active .kader-name-text{color:#047857}body.light-mode .kader-inactive .kader-name-text{color:#b91c1c}`;
        document.head.appendChild(st);
    }
    Object.keys(window.MEMBERS_DATABASE)
        .sort((a, b) => Number(window.isMemberInactive(a, window.MEMBERS_DATABASE[a])) - Number(window.isMemberInactive(b, window.MEMBERS_DATABASE[b])))
        .forEach(alias => {
            const b = document.createElement('button');
            b.className = 'name-panel-btn kader-card-btn ' + (window.isMemberInactive(alias, window.MEMBERS_DATABASE[alias]) ? 'kader-inactive' : 'kader-active');
            b.innerHTML = `<div class="kader-name-text">${alias}</div>`;
            b.onclick = () => { window.currentActiveAlias = alias; window.displayMemberCardData(alias); };
            container.appendChild(b);
        });
};

window.outputRowsHtml = list => list.map(r => `<div class="inset-pill"><span class="label">${r.label}</span><span class="value">${(r.label === "أسماء الأبناء" || r.label === "الأبناء") ? window.cleanChildrenNames(r.val) : r.val}</span></div>`).join('');

window.outputTableHtml = function(list, type) {
    const h = type === 'work' ? ['النوع','رقم الكتاب','التاريخ'] : type === 'punishments' ? ['نوع العقوبة','رقم الكتاب','تاريخه'] : ['نوع الشكر','رقم الكتاب','تاريخه'];
    let rows = list.length === 0
        ? `<tr><td colspan="3" class="empty-cell">لا يوجد</td></tr>` + '<tr><td></td><td></td><td></td></tr>'.repeat(4)
        : Array.from({ length: Math.max(5, list.length) }, (_, i) => i < list.length ? `<tr><td>${list[i].title || ''}</td><td>${list[i].doc || ''}</td><td>${list[i].date || ''}</td></tr>` : '<tr><td></td><td></td><td></td></tr>').join('');
    return `<table class="modern-table"><thead><tr><th>${h[0]}</th><th>${h[1]}</th><th>${h[2]}</th></tr></thead><tbody>${rows}</tbody></table>`;
};

window.displayMemberCardData = function(alias) {
    window.currentActiveAlias = alias;
    const u = window.MEMBERS_DATABASE[alias];
    if (!u) return;
    hide('adminKaderListScreen'); hide('dashboardScreen'); show('profileDetailScreen');
    $('profileFullName').innerText = u.fullName;
    $('primaryDetailsContainer').innerHTML = window.outputRowsHtml(u.basic);
    const img = $('profileImage'), fb = img.nextElementSibling;
    if (u.avatar?.trim()) { img.src = u.avatar; img.classList.remove('hidden'); fb?.classList.add('hidden'); }
    else { img.classList.add('hidden'); fb?.classList.remove('hidden'); }
    $('driveLinkBtn').href = u.drive;
    hide('dynamicDetailDisplayBox');
    document.querySelectorAll('.panel-tab-btn').forEach(b => b.classList.remove('active-tab'));

    hide('memberEvalPanelBox');
    if ($('memberEvalChevron')) $('memberEvalChevron').innerText = '▼';
    if ($('memberEvalSubContent')) $('memberEvalSubContent').innerHTML = '';
};

window.closeProfileScreen = () => switchScreen('profileDetailScreen', window.globalAdminMode ? 'adminKaderListScreen' : 'dashboardScreen');

window.loadSpecificDetail = function(key, el) {
    document.querySelectorAll('.panel-tab-btn').forEach(b => b.classList.remove('active-tab'));
    el?.classList.add('active-tab');
    const u = window.MEMBERS_DATABASE[window.currentActiveAlias];
    if (!u) return;
    const titles = { skills: 'الدورات والمهارات', housing: 'معلومات السكن', work: 'العمل والمسؤوليات', punishments: 'السجل الانضباطي', awards: 'كتب الشكر والتقدير' };
    $('dynamicDetailTitle').innerText = titles[key] || '';
    $('dynamicDetailContent').innerHTML = ['work','punishments','awards'].includes(key) ? window.outputTableHtml(u[key], key) : window.outputRowsHtml(u[key]);
    show('dynamicDetailDisplayBox');
};

window.toggleMemberEvaluationPanel = function() {
    const panel = $('memberEvalPanelBox'), chev = $('memberEvalChevron');
    if (!panel) return;
    const willOpen = panel.classList.contains('hidden');
    panel.classList.toggle('hidden');
    if (chev) chev.innerText = willOpen ? '▲' : '▼';
    if (willOpen) window.openMemberEvalSubTab('media');
};

window.openMemberEvalSubTab = function(subTab) {
    const u = window.MEMBERS_DATABASE[window.currentActiveAlias];
    if (!u) return;
    $('evalTabMediaBtn')?.classList.toggle('saji-btn', subTab === 'media');
    $('evalTabActBtn')?.classList.toggle('saji-btn', subTab === 'activities');
    if (subTab === 'media') window.renderMemberMediaEvaluation(u);
    else window.renderMemberActivitiesEvaluation(u);
};

// أدوات التقييم الإعلامي:
// - الشارحة (-) أو أي رمز غير رقمي => "غير مشارك" (لا يُحسب في المتوسط أو النسبة السنوية)
// - الخلية الفارغة ("") => لا تُحسب حتى يُكتب فيها
// - الرقم (بما فيه 0 أو 1) => يُحسب كما هو بالضبط ويُضاف لعدد الأشهر المشاركة
function getEvalGradeInfo(pct) {
    if (pct >= 85) return { color: '#10b981', grade: 'ممتاز 🌟', interaction: 'تفاعل متميز جداً' };
    if (pct >= 70) return { color: '#00B4D8', grade: 'جيد جداً ✨', interaction: 'تفاعل جيد جداً' };
    if (pct >= 50) return { color: '#f59e0b', grade: 'جيد 👍', interaction: 'تفاعل متوسط' };
    return { color: '#ef4444', grade: 'ضعيف ⚡', interaction: 'تفاعل محدود' };
}

function parseMediaCellScore(raw) {
    if (raw === null || raw === undefined) return { status: 'empty', val: null };
    const s = normDigits(raw);
    if (s === '') return { status: 'empty', val: null };
    if (s === '-' || s === '—' || s === '–') return { status: 'not_participating', val: null };
    const n = parseFloat(s.replace(/%/g, ''));
    if (isNaN(n)) return { status: 'not_participating', val: null };
    return { status: 'scored', val: Math.min(100, Math.max(0, Math.round(n))) };
}

// النسبة السنوية تبدأ بالظهور عند الوصول لشهر 12 (تفعيل شهر 12) أو انتهاء السنة
function isMediaYearReadyForAnnual(year, activeMonthsCount, hasMonth12, maxYearDetected) {
    if (hasMonth12) return true;
    if (activeMonthsCount >= 12) return true;
    const curY = new Date().getFullYear();
    if (year < curY || (maxYearDetected && year < maxYearDetected)) return true;
    return false;
}

function colIndexToLetterClient(index) {
    let letter = "", n = index;
    while (n >= 0) { letter = String.fromCharCode((n % 26) + 65) + letter; n = Math.floor(n / 26) - 1; }
    return letter;
}

function normalizeMediaYearObject(yObj) {
    if (!yObj) return { year: "", columns: [], months: {} };
    let columns = [];
    if (Array.isArray(yObj.columns) && yObj.columns.length) {
        columns = yObj.columns.map(c => ({ cell: String(c.cell).toUpperCase(), name: String(c.name || c.cell).trim() }));
    } else if (Array.isArray(yObj.members) && yObj.members.length) {
        columns = yObj.members.map((m, i) => ({ cell: colIndexToLetterClient(i + 1) + "1", name: String(m).trim(), legacyKey: m }));
    }
    const months = {};
    Object.values(yObj.months || {}).forEach(m => {
        if (!m) return;
        const normScores = {};
        columns.forEach(c => {
            const raw = (m.scores && c.cell in m.scores) ? m.scores[c.cell] : (m.scores && c.legacyKey && c.legacyKey in m.scores ? m.scores[c.legacyKey] : (m.scores ? m.scores[c.name] : null));
            normScores[c.cell] = raw;
        });
        months[m.monthNum] = { monthNum: +m.monthNum, label: m.label || `شهر ${m.monthNum}`, hasData: Boolean(m.hasData), scores: normScores };
    });
    return { year: String(yObj.year || ""), columns, months };
}

async function fetchMediaEvalData(force = false) {
    if (!force && window._mediaEvalRawCache) return window._mediaEvalRawCache;
    const res = await fetch(`${MEDIA_EVAL_API_URL}?t=${Date.now()}`, { redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.success || !data.years) throw new Error(data.error || "تعذر قراءة جدول التقييم الإعلامي");
    const normYears = {};
    Object.keys(data.years).forEach(y => { normYears[y] = normalizeMediaYearObject(data.years[y]); });
    window._mediaEvalRawCache = { years: normYears, updatedAt: data.updatedAt };
    return window._mediaEvalRawCache;
}

function isRawNameMatchingSingleMember(rawKey, member) {
    const cleanOrig = String(rawKey || '').replace(/^[\d\-\.\)\(\•\*\_–—]+/, '').trim();
    if (!cleanOrig || cleanOrig.length < 2 || cleanOrig === "لا يوجد" || cleanOrig === "-") return false;

    const li = window.lightNormalizeArabic(cleanOrig), ni = window.normalizeNameForMatching(cleanOrig);
    const mName = member.fullName, mLi = window.lightNormalizeArabic(mName), mNi = window.normalizeNameForMatching(mName);
    if (cleanOrig === mName || li === mLi || ni === mNi) return true;

    const g1 = window.findIdentityGroup(cleanOrig), g2 = window.findIdentityGroup(mName);
    if (g1 && g2 && g1.canonical === g2.canonical) return true;
    if (g1 && window.findOfficialMemberForGroup(g1, [mName]) === mName) return true;

    if (li.startsWith("ابو ") && li.split(' ').length === 2) {
        const kid = li.split(' ')[1];
        const row = member.basic?.find(b => b.label && (b.label.includes("أبناء") || b.label.includes("ابناء")));
        if (kid?.length >= 3 && kid !== "الحسن" && row?.val && window.lightNormalizeArabic(window.cleanChildrenNames(row.val)).split(/\s+و\s+|\s+/).includes(kid)) return true;
    }

    const iw = ni.split(' ').filter(Boolean), ow = mNi.split(' ').filter(Boolean);
    if (iw.length < 2 || ow.length < 2) return false;
    const firstOk = (iw[0] === ow[0]) || (iw[0].length >= 4 && ow[0].length >= 4 && window.getEditDistance(iw[0], ow[0]) <= 1);
    if (!firstOk) return false;
    for (let i = 1; i < iw.length; i++) {
        if (iw[i].length < 3) continue;
        const a = iw[i].replace(/^ال(?=.{3})/, '');
        for (let j = 1; j < ow.length; j++) {
            const b = ow[j].replace(/^ال(?=.{3})/, '');
            if (ow[j] === iw[i] || a === b || (a.length >= 4 && b.length >= 4 && (b.startsWith(a) || a.startsWith(b) || window.getEditDistance(a, b) <= 1))) return true;
        }
    }
    return false;
}

function resolveMemberMediaCell(yObj, member) {
    const cols = yObj?.columns || [];
    if (!cols.length) return null;
    if (member.cellRef) {
        const direct = cols.find(c => c.cell === member.cellRef.toUpperCase());
        if (direct) return direct.cell;
    }
    for (let col of cols) {
        const aliases = MEDIA_CELL_ALIASES[col.cell];
        if (aliases && aliases.some(a => isRawNameMatchingSingleMember(a, member))) return col.cell;
    }
    const byName = cols.find(c => isRawNameMatchingSingleMember(c.name, member));
    return byName ? byName.cell : null;
}

// 1) التقييم الإعلامي الخاص بالعضو داخل قائمة «تقييمي»
window.renderMemberMediaEvaluation = async function(member) {
    const box = $('memberEvalSubContent');
    if (!box) return;
    box.innerHTML = window.getNiceLoaderHtml("جاري جلب تقييمك الإعلامي الخاص...");

    try {
        const data = await fetchMediaEvalData(false);
        const sortedYears = Object.keys(data.years).map(Number).filter(n => !isNaN(n)).sort((a, b) => b - a);
        const maxYear = sortedYears[0] || new Date().getFullYear();

        const myMonthly = [], myYears = [];
        sortedYears.forEach(yNum => {
            const yObj = data.years[String(yNum)];
            const cellId = resolveMemberMediaCell(yObj, member);
            if (!cellId) return;

            const activeMonths = Object.values(yObj.months || {}).filter(m => m.hasData).sort((a, b) => b.monthNum - a.monthNum);
            const myScoredVals = [];
            let hasMonth12 = false;

            activeMonths.forEach(m => {
                if (m.monthNum === 12) hasMonth12 = true;
                const parsed = parseMediaCellScore(m.scores[cellId]);
                if (parsed.status === 'scored') {
                    myMonthly.push({ year: yNum, month: m.monthNum, label: m.label, status: 'scored', percent: parsed.val });
                    myScoredVals.push(parsed.val);
                } else if (parsed.status === 'not_participating') {
                    myMonthly.push({ year: yNum, month: m.monthNum, label: m.label, status: 'not_participating', percent: null });
                }
            });

            if (activeMonths.length) {
                const sum = myScoredVals.reduce((a, b) => a + b, 0);
                const avg = myScoredVals.length ? Math.round(sum / myScoredVals.length) : null;
                const ready = isMediaYearReadyForAnnual(yNum, activeMonths.length, hasMonth12, maxYear);
                myYears.push({
                    year: yNum,
                    participatedMonths: myScoredVals.length,
                    avgSoFar: avg,
                    annualPct: ready ? avg : null,
                    completed: ready
                });
            }
        });

        myMonthly.sort((a, b) => (b.year !== a.year) ? b.year - a.year : b.month - a.month);

        if (!myMonthly.length) {
            box.innerHTML = `<div class="inset-pill text-center" style="display:block;padding:18px;color:var(--text-muted);">لا يوجد تقييم إعلامي مسجل لك حتى الآن.<br><button type="button" class="panel-btn mini-btn mt-10" onclick="window._mediaEvalRawCache=null;window.openMemberEvalSubTab('media')">🔄 تحديث</button></div>`;
            return;
        }

        const latest = myMonthly[0];
        const isNotPart = latest.status === 'not_participating';
        const lg = !isNotPart ? getEvalGradeInfo(latest.percent) : { color: '#64748b', grade: 'غير مشارك', interaction: 'غير مشارك في هذا الشهر' };
        const latestYearObj = myYears.find(y => y.year === latest.year);

        const yearlyHtml = myYears.map(ys => {
            if (ys.completed) {
                if (ys.annualPct === null) {
                    return `<div class="inset-pill mt-10" style="justify-content:center;gap:8px;opacity:.9;font-size:.84rem;"><span>التقييم الإعلامي السنوي (سنة ${ys.year}): <strong>غير مشارك</strong></span></div>`;
                }
                const yg = getEvalGradeInfo(ys.annualPct);
                return `
                    <div class="panel-card p-15 mt-10" style="border-right:4px solid ${yg.color};background:rgba(0,180,216,0.06);">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                            <strong style="color:var(--gold);">🏆 التقييم الإعلامي السنوي (سنة ${ys.year})</strong>
                            <span style="background:${yg.color};color:#fff;padding:2px 10px;border-radius:12px;font-size:.82rem;font-weight:bold;">${ys.annualPct}% • ${yg.grade}</span>
                        </div>
                        <div style="background:rgba(0,0,0,0.18);height:10px;border-radius:10px;overflow:hidden;margin-bottom:8px;"><div style="width:${ys.annualPct}%;height:100%;background:${yg.color};"></div></div>
                        <div style="font-size:.83rem;color:var(--text-muted);">التفاعل السنوي: <strong>${yg.interaction}</strong> | الأشهر المشاركة: <strong>${ys.participatedMonths} شهر</strong></div>
                    </div>`;
            }
            return `<div class="inset-pill mt-10" style="justify-content:center;gap:8px;opacity:.9;font-size:.84rem;text-align:center;"><span>⏳ سوف يظهر التقييم السنوي بنهاية السنة الحالية.</span></div>`;
        }).join('');

        box.innerHTML = `
            <div class="panel-card p-15" style="border-right:4px solid ${lg.color};background:rgba(0,0,0,0.08);">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                    <strong style="color:var(--gold);font-size:1rem;">📅 آخر تقييم إعلامي (${latest.label} - ${latest.year})</strong>
                    <span style="background:${lg.color};color:#fff;padding:3px 12px;border-radius:20px;font-size:.85rem;font-weight:bold;">${!isNotPart ? `${latest.percent}% • ${lg.grade}` : 'غير مشارك'}</span>
                </div>
                ${!isNotPart ? `<div style="background:rgba(0,0,0,0.2);height:12px;border-radius:10px;overflow:hidden;margin-bottom:12px;"><div style="width:${latest.percent}%;height:100%;background:${lg.color};transition:width .5s;"></div></div>` : ''}
                <div class="inset-pill"><span class="label">النسبة المئوية لآخر شهر</span><span class="value" style="color:${lg.color};">${!isNotPart ? latest.percent + '%' : 'غير مشارك'}</span></div>
                <div class="inset-pill"><span class="label">مستوى التفاعل</span><span class="value">${lg.interaction}</span></div>
                ${latestYearObj && latestYearObj.avgSoFar !== null && !latestYearObj.completed ? `<div class="inset-pill"><span class="label">متوسط التفاعل للآن (${latestYearObj.participatedMonths} شهر)</span><span class="value" style="color:${getEvalGradeInfo(latestYearObj.avgSoFar).color};">${latestYearObj.avgSoFar}%</span></div>` : ''}
            </div>
            ${yearlyHtml}
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:.75rem;color:var(--text-muted);">
                <span>🔒 هذا التقييم خاص بك وحدك ولا يظهر لأي عضو آخر.</span>
                <button type="button" class="panel-btn mini-btn" style="padding:3px 10px;font-size:.75rem;" onclick="window._mediaEvalRawCache=null;window.openMemberEvalSubTab('media')">🔄 تحديث</button>
            </div>`;
    } catch {
        box.innerHTML = `<div class="inset-pill text-center" style="display:block;color:var(--error);padding:16px;">⚠️ تعذر جلب التقييم الإعلامي حالياً.<br><button type="button" class="panel-btn mini-btn mt-10" onclick="window._mediaEvalRawCache=null;window.openMemberEvalSubTab('media')">🔄 إعادة المحاولة</button></div>`;
    }
};

function didMemberParticipateInForm(form, member) {
    for (let key in form) {
        if (!/(اسماء|أسماء|مشاركين|المشاركين|الحضور|الكادر المشارك|الاعضاء|الأعضاء)/.test(key)) continue;
        const val = String(form[key] || '').trim();
        if (!val || val === "لا يوجد") continue;
        const parts = val.split(/[\r\n,،؛\/\|•]+|\s+-\s+|\s+–\s+|\s+و\s+(?=[أ-ي])/);
        if (parts.some(p => isRawNameMatchingSingleMember(p.replace(/^\d+[\-\.\)\s]+/, '').trim(), member))) return true;
    }
    return false;
}

// 2) تقييم الأنشطة الخاص بالعضو داخل قائمة «تقييمي» (الكلي + الأنشطة المركزية فقط)
function computeMemberActivitiesSummary(formsList, member) {
    const byYear = {}, allMonths = [];
    let overallTotal = 0, overallAttended = 0;

    (formsList || []).forEach(form => {
        const attended = didMemberParticipateInForm(form, member);
        overallTotal++;
        if (attended) overallAttended++;

        const py = parseMonthYearFromText(extractFormDate(form, 'tajammu'));
        if (!py) return;
        const yObj = (byYear[py.year] ||= { total: 0, attended: 0, months: {} });
        const mObj = (yObj.months[py.month] ||= { year: py.year, month: py.month, total: 0, attended: 0 });
        yObj.total++; mObj.total++;
        if (attended) { yObj.attended++; mObj.attended++; }
    });

    Object.values(byYear).forEach(yObj => Object.values(yObj.months).forEach(m => allMonths.push(m)));
    allMonths.sort((a, b) => (b.year !== a.year) ? b.year - a.year : b.month - a.month);

    const sortedYears = Object.keys(byYear).map(Number).sort((a, b) => b - a);
    const maxYear = sortedYears[0] || new Date().getFullYear();
    const latestM = allMonths[0] || null;
    const latestPct = latestM?.total ? Math.round((latestM.attended / latestM.total) * 100) : 0;
    const curY = sortedYears[0] || null;
    const curYObj = curY ? byYear[curY] : null;
    const curYPct = curYObj?.total ? Math.round((curYObj.attended / curYObj.total) * 100) : 0;
    const overallPct = overallTotal ? Math.round((overallAttended / overallTotal) * 100) : 0;

    return {
        byYear, sortedYears, maxYear,
        latestM, latestPct,
        curY, curYObj, curYPct,
        overallTotal, overallAttended, overallPct
    };
}

function buildMemberActivitiesCardHtml(summary, opts) {
    const { sectionTitle, unitLabel, accentFallback, emptyMsg, isCentral } = opts;
    if (!summary.overallTotal) {
        return `
            <div class="panel-card p-15 ${isCentral ? 'mt-15' : ''}" style="border-right:4px solid ${accentFallback};background:rgba(0,0,0,0.08);">
                <div style="margin-bottom:8px;"><strong style="color:var(--gold);font-size:1rem;">${sectionTitle}</strong></div>
                <div class="inset-pill text-center" style="display:block;padding:12px;color:var(--text-muted);margin:0;">${emptyMsg}</div>
            </div>`;
    }

    const lg = getEvalGradeInfo(summary.latestPct);
    const cg = getEvalGradeInfo(summary.curYPct);
    const og = getEvalGradeInfo(summary.overallPct);
    const borderCol = isCentral ? '#00B4D8' : lg.color;

    const completedYearsHtml = summary.sortedYears.map(y => {
        const yo = summary.byYear[y], mKeys = Object.keys(yo.months).map(Number);
        if (!isMediaYearReadyForAnnual(y, mKeys.length, mKeys.includes(12), summary.maxYear)) return '';
        const pct = yo.total ? Math.round((yo.attended / yo.total) * 100) : 0, yg = getEvalGradeInfo(pct);
        return `<div class="panel-card p-15 mt-10" style="border-right:4px solid ${yg.color};background:rgba(0,180,216,0.06);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
                <strong style="color:var(--gold);">🏆 الحصيلة السنوية ${isCentral ? '(أنشطة مركزية)' : '(كافة المؤسسات)'} - سنة ${y}</strong>
                <span style="background:${yg.color};color:#fff;padding:2px 10px;border-radius:12px;font-size:.82rem;font-weight:bold;">${pct}% • ${yg.grade}</span>
            </div>
            <div style="font-size:.84rem;color:var(--text-main);">شاركت في <strong>${yo.attended}</strong> من أصل <strong>${yo.total}</strong> ${unitLabel}.</div>
        </div>`;
    }).join('');

    return `
        <div class="panel-card p-15 ${isCentral ? 'mt-15' : ''}" style="border-right:4px solid ${borderCol};background:${isCentral ? 'rgba(0,180,216,0.07)' : 'rgba(0,0,0,0.08)'};">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                <strong style="color:var(--gold);font-size:1rem;">${sectionTitle}</strong>
                <span style="background:${lg.color};color:#fff;padding:3px 12px;border-radius:20px;font-size:.82rem;font-weight:bold;">آخر شهر: ${summary.latestPct}% • ${lg.grade}</span>
            </div>
            <div style="background:rgba(0,0,0,0.2);height:11px;border-radius:10px;overflow:hidden;margin-bottom:12px;"><div style="width:${summary.latestPct}%;height:100%;background:${lg.color};transition:width .4s;"></div></div>
            <div class="inset-pill">
                <span class="label">📅 آخر شهر (${summary.latestM ? `شهر ${summary.latestM.month} - ${summary.latestM.year}` : '-'})</span>
                <span class="value" style="color:${lg.color};">${summary.latestPct}% (${summary.latestM?.attended || 0} من أصل ${summary.latestM?.total || 0} ${unitLabel})</span>
            </div>
            ${summary.curY ? `<div class="inset-pill">
                <span class="label">📆 حصيلة سنة ${summary.curY}</span>
                <span class="value" style="color:${cg.color};">${summary.curYPct}% (${summary.curYObj?.attended || 0} من أصل ${summary.curYObj?.total || 0} ${unitLabel})</span>
            </div>` : ''}
            <div class="inset-pill" style="border-color:${og.color}55;background:rgba(0,180,216,0.08);">
                <span class="label">📊 المجموع الكلي ${isCentral ? '(الأنشطة المركزية)' : '(كافة المؤسسات)'}</span>
                <span class="value" style="color:${og.color};font-weight:800;">${summary.overallPct}% • ${og.grade} (${summary.overallAttended} من أصل ${summary.overallTotal} ${unitLabel})</span>
            </div>
        </div>
        ${completedYearsHtml}`;
}

window.renderMemberActivitiesEvaluation = async function(member) {
    const box = $('memberEvalSubContent');
    if (!box) return;
    box.innerHTML = window.getNiceLoaderHtml("جاري احتساب نسبة مشاركاتك في الأنشطة الكلية والأنشطة المركزية...");

    try {
        if (!window.allFormsData.tajammu?.length) await window.refreshFormsDataSilently();
        const forms = window.allFormsData.tajammu || [];
        if (!forms.length) return box.innerHTML = `<div class="inset-pill text-center" style="display:block;padding:18px;color:var(--text-muted);">لا توجد استمارات أنشطة للتجمع مسجلة حالياً.</div>`;

        const centralForms = forms.filter(f => window.isCentralActivityForm(f, 'tajammu'));
        const totalSummary = computeMemberActivitiesSummary(forms, member);
        const centralSummary = computeMemberActivitiesSummary(centralForms, member);

        const totalCardHtml = buildMemberActivitiesCardHtml(totalSummary, {
            sectionTitle: '🎯 مشاركاتك الكلية في الأنشطة (كافة المؤسسات)',
            unitLabel: 'نشاط',
            accentFallback: '#10b981',
            emptyMsg: 'لا توجد أنشطة مسجلة حالياً.',
            isCentral: false
        });

        const centralCardHtml = buildMemberActivitiesCardHtml(centralSummary, {
            sectionTitle: '🏛️ مشاركاتك على مستوى الأنشطة المركزية فقط',
            unitLabel: 'نشاط مركزي',
            accentFallback: '#00B4D8',
            emptyMsg: 'لا توجد أنشطة مركزية مسجلة حالياً.',
            isCentral: true
        });

        box.innerHTML = `
            ${totalCardHtml}
            ${centralCardHtml}
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px;font-size:.75rem;color:var(--text-muted);">
                <span>🔒 تُحتسب النسب من استمارات التجمع (الكلي والأنشطة المركزية بشكل مستقل) وبخصوصية تامة لك وحدك.</span>
                <button type="button" class="panel-btn mini-btn" style="padding:3px 10px;font-size:.75rem;" onclick="window.allFormsData.tajammu=[];window.openMemberEvalSubTab('activities')">🔄 تحديث</button>
            </div>`;
    } catch {
        box.innerHTML = `<div class="inset-pill text-center" style="display:block;color:var(--error);padding:16px;">⚠️ فشل تحميل تقييم الأنشطة، يرجى المحاولة لاحقاً.</div>`;
    }
};

// ==================== 6. واجهة التقييم الإعلامي الكاملة داخل قسم الإعلام المركزي ====================
function ensureMediaEvalAdminScreen() {
    let scr = $('mediaEvalAdminScreen');
    if (!scr) {
        scr = document.createElement('div');
        scr.id = 'mediaEvalAdminScreen';
        scr.className = 'screen hidden';
        $('mediaCentralScreen').parentNode.insertBefore(scr, $('mediaCentralScreen').nextSibling);
    }
    return scr;
}

window.navigateToMediaEvalAdmin = async function(forceRefresh = false) {
    hide('mediaCentralScreen');
    const scr = ensureMediaEvalAdminScreen();
    show('mediaEvalAdminScreen');
    window._mediaEvalViewState = { level: 'years', year: null, month: null };
    scr.innerHTML = `
        <div class="view-header panel-card saji-border mb-20" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <h3 class="primary-title" id="mediaEvalAdminTitle">📊 التقييم الإعلامي - السنوات</h3>
            <div style="display:flex;gap:8px;align-items:center;">
                <button class="panel-btn mini-btn" style="border-color:var(--saji-main);color:var(--gold);" onclick="window.navigateToMediaEvalAdmin(true)">🔄 تحديث</button>
                <button class="panel-btn mini-btn" id="mediaEvalAdminBackBtn" onclick="window.goBackToMediaFromEval()">↩ العودة</button>
            </div>
        </div>
        <div id="mediaEvalAdminBody">${window.getNiceLoaderHtml("جاري مزامنة بيانات التقييم الإعلامي...")}</div>`;
    try {
        await fetchMediaEvalData(forceRefresh);
        window.renderMediaEvalYearsView();
    } catch (e) {
        $('mediaEvalAdminBody').innerHTML = `<div class="panel-card p-15 text-center" style="color:var(--error);">⚠️ تعذر جلب بيانات التقييم الإعلامي: ${e.message}</div>`;
    }
};

window.goBackToMediaFromEval = () => {
    window.mediaEvalChartInstance?.destroy();
    switchScreen('mediaEvalAdminScreen', 'mediaCentralScreen');
};

window.renderMediaEvalYearsView = function() {
    window._mediaEvalViewState = { level: 'years', year: null, month: null };
    $('mediaEvalAdminTitle').innerText = '📊 التقييم الإعلامي - السنوات';
    $('mediaEvalAdminBackBtn').onclick = window.goBackToMediaFromEval;
    const years = window._mediaEvalRawCache?.years || {};
    const sorted = Object.keys(years).sort((a, b) => Number(b) - Number(a));
    if (!sorted.length) return $('mediaEvalAdminBody').innerHTML = '<div class="panel-card p-15 text-center">لا توجد سنوات مسجلة بعد.</div>';

    $('mediaEvalAdminBody').innerHTML = `<div class="square-panel-grid">${sorted.map(y => {
        const yObj = years[y], activeCnt = Object.values(yObj.months || {}).filter(m => m.hasData).length;
        return `<button class="panel-card square-btn saji-hover-card" onclick="window.openMediaEvalYearMonths('${y}')">
            <div class="card-icon">🗂️</div>
            <div class="card-text-container"><h3>سنة ${y}</h3><p class="service-desc">${activeCnt} أشهر مفعّلة | ${yObj.columns.length} عضو كادر</p></div>
        </button>`;
    }).join('')}</div>`;
};

window.openMediaEvalYearMonths = function(yearKey) {
    window._mediaEvalViewState = { level: 'months', year: yearKey, month: null };
    const yObj = window._mediaEvalRawCache?.years?.[yearKey];
    if (!yObj) return;
    $('mediaEvalAdminTitle').innerText = `📊 التقييم الإعلامي - سنة ${yearKey}`;
    $('mediaEvalAdminBackBtn').onclick = window.renderMediaEvalYearsView;

    const activeMonths = Object.values(yObj.months || {}).filter(m => m.hasData).sort((a, b) => b.monthNum - a.monthNum);
    const monthsCards = activeMonths.map(m => {
        const vals = Object.values(m.scores).map(parseMediaCellScore).filter(p => p.status === 'scored').map(p => p.val);
        const avg = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
        return `<button class="panel-card square-btn saji-hover-card" onclick="window.openMediaEvalDetail('${yearKey}', ${m.monthNum})">
            <div class="card-icon">📅</div>
            <div class="card-text-container"><h3>${m.label}</h3><p class="service-desc">متوسط التفاعل: ${avg}% (${vals.length} مشارك)</p></div>
        </button>`;
    }).join('');

    $('mediaEvalAdminBody').innerHTML = `
        <div class="text-center mb-20">
            <button class="pill-action-btn" style="background:linear-gradient(135deg,var(--saji-main),var(--gold));color:#fff;padding:11px 28px;border:none;border-radius:25px;font-size:.95rem;box-shadow:0 4px 12px rgba(0,180,216,0.25);" onclick="window.openMediaEvalDetail('${yearKey}', 'annual')">🏆 التقييم الإعلامي السنوي لسنة ${yearKey}</button>
        </div>
        <div class="square-panel-grid">${monthsCards || '<div class="panel-card p-15 text-center" style="grid-column:1/-1;">لا توجد أشهر مفعّلة في هذه السنة بعد.</div>'}</div>`;
};

window.openMediaEvalDetail = function(yearKey, monthOrAnnual) {
    window._mediaEvalViewState = { level: 'detail', year: yearKey, month: monthOrAnnual };
    const allYears = window._mediaEvalRawCache?.years || {};
    const yObj = allYears[yearKey];
    if (!yObj) return;
    const isAnnual = monthOrAnnual === 'annual';
    const titleText = isAnnual ? `التقييم الإعلامي السنوي - سنة ${yearKey}` : `التقييم الإعلامي - شهر ${monthOrAnnual} (${yearKey})`;
    $('mediaEvalAdminTitle').innerText = `📊 ${titleText}`;
    $('mediaEvalAdminBackBtn').onclick = () => window.openMediaEvalYearMonths(yearKey);

    const sortedYears = Object.keys(allYears).map(Number).filter(n => !isNaN(n)).sort((a, b) => b - a);
    const maxYear = sortedYears[0] || new Date().getFullYear();
    const activeMonths = Object.values(yObj.months || {}).filter(m => m.hasData);
    const hasMonth12 = Boolean(yObj.months?.[12]?.hasData);
    const isAnnualReady = isMediaYearReadyForAnnual(Number(yearKey), activeMonths.length, hasMonth12, maxYear);

    const rows = yObj.columns.map(col => {
        if (isAnnual) {
            const parsedList = activeMonths.map(m => parseMediaCellScore(m.scores[col.cell]));
            const scoredVals = parsedList.filter(p => p.status === 'scored').map(p => p.val);
            const hasDash = parsedList.some(p => p.status === 'not_participating');
            const sum = scoredVals.reduce((a, b) => a + b, 0);
            const avg = scoredVals.length ? Math.round(sum / scoredVals.length) : null;
            return {
                name: col.name,
                status: scoredVals.length ? 'scored' : (hasDash ? 'not_participating' : 'empty'),
                score: avg,
                annualPct: isAnnualReady ? avg : null,
                participatedMonths: scoredVals.length
            };
        }
        const parsed = parseMediaCellScore(yObj.months[monthOrAnnual]?.scores?.[col.cell]);
        return {
            name: col.name,
            status: parsed.status,
            score: parsed.val,
            annualPct: null,
            participatedMonths: parsed.status === 'scored' ? 1 : 0
        };
    }).sort((a, b) => {
        const va = a.status === 'scored' ? a.score : (a.status === 'not_participating' ? -1 : -2);
        const vb = b.status === 'scored' ? b.score : (b.status === 'not_participating' ? -1 : -2);
        return vb - va;
    });

    const scoredRows = rows.filter(r => r.status === 'scored');
    const notPartRows = rows.filter(r => r.status === 'not_participating');
    const avgAll = scoredRows.length ? Math.round(scoredRows.reduce((a, b) => a + b.score, 0) / scoredRows.length) : 0;
    const annualAvgAll = (isAnnualReady && scoredRows.length) ? Math.round(scoredRows.reduce((a, b) => a + (b.annualPct ?? 0), 0) / scoredRows.length) : null;
    const topMember = scoredRows[0];

    $('mediaEvalAdminBody').innerHTML = `
        <div style="display:flex;flex-direction:column;gap:18px;">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px;">
                <div class="panel-card saji-border p-15 text-center"><div style="font-size:.82rem;color:var(--text-muted);">${isAnnual ? 'متوسط التفاعل للآن' : 'متوسط التفاعل للشهر'}</div><div style="font-size:1.6rem;font-weight:800;color:#00B4D8;">${avgAll}%</div></div>
                ${isAnnual ? `<div class="panel-card saji-border p-15 text-center"><div style="font-size:.82rem;color:var(--text-muted);">النسبة السنوية</div><div style="font-size:${isAnnualReady ? '1.6rem' : '.95rem'};font-weight:800;color:${isAnnualReady ? '#10b981' : 'var(--gold)'};margin-top:${isAnnualReady ? '0' : '8px'};">${isAnnualReady ? annualAvgAll + '%' : 'تظهر عند الوصول لشهر 12'}</div></div>` : ''}
                <div class="panel-card saji-border p-15 text-center"><div style="font-size:.82rem;color:var(--text-muted);">الأعلى تفاعلاً</div><div style="font-size:1rem;font-weight:800;color:#10b981;margin-top:6px;">${topMember ? `${topMember.name} (${topMember.score}%)` : '-'}</div></div>
                <div class="panel-card saji-border p-15 text-center"><div style="font-size:.82rem;color:var(--text-muted);">${isAnnual ? 'المشاركون / غير المشاركين' : 'المشاركون في الشهر'}</div><div style="font-size:1.15rem;font-weight:800;color:var(--gold);margin-top:4px;">${scoredRows.length} مشارك${notPartRows.length ? ` • ${notPartRows.length} غير مشارك` : ''}</div></div>
            </div>

            <div class="panel-card saji-border p-15">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;border-bottom:1px solid rgba(0,180,216,0.2);padding-bottom:10px;">
                    <h4 class="gold-text" style="margin:0;">📈 المخطط البياني لنسب التقييم الإعلامي</h4>
                    <button class="pill-action-btn" style="background:linear-gradient(135deg,var(--saji-main),var(--gold));color:#fff;border:none;padding:7px 16px;border-radius:20px;font-size:.85rem;" onclick="window.downloadMediaEvalPDF('${yearKey}', '${monthOrAnnual}')">📄 تحميل التقييم (PDF)</button>
                </div>
                <div style="position:relative;width:100%;height:${Math.max(360, rows.length * 30)}px;">
                    <canvas id="mediaEvalAdminChart"></canvas>
                </div>
            </div>

            <div class="panel-card saji-border p-15" style="overflow-x:auto;">
                <h4 class="gold-text mb-15">📋 جدول الترتيب والتفاصيل</h4>
                <table class="modern-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>الاسم</th>
                            <th>${isAnnual ? 'متوسط التفاعل للآن' : 'النسبة المئوية'}</th>
                            ${isAnnual ? '<th>النسبة السنوية</th><th>الأشهر المشاركة</th>' : ''}
                            <th>التقدير والتفاعل</th>
                        </tr>
                    </thead>
                    <tbody>${rows.map((r, i) => {
                        const isScored = r.status === 'scored';
                        const isNotPart = r.status === 'not_participating';
                        const g = isScored ? getEvalGradeInfo(r.score) : { color: '#64748b', grade: isNotPart ? 'غير مشارك' : 'لم يُقيّم بعد' };
                        const ag = (isScored && r.annualPct !== null) ? getEvalGradeInfo(r.annualPct) : null;
                        const scoreDisplay = isScored ? `${r.score}%` : (isNotPart ? 'غير مشارك' : '—');
                        const annualDisplay = isNotPart
                            ? '<span style="color:#64748b;">غير مشارك</span>'
                            : (isAnnualReady && r.annualPct !== null
                                ? `<span style="color:${ag.color};">${r.annualPct}%</span>`
                                : '<span style="font-size:.78rem;opacity:.8;">تظهر بنهاية السنة</span>');
                        return `<tr>
                            <td style="font-weight:bold;">${i + 1}</td>
                            <td style="font-weight:bold;text-align:right;">${r.name}</td>
                            <td style="font-weight:800;color:${g.color};">${scoreDisplay}</td>
                            ${isAnnual ? `<td style="font-weight:800;">${annualDisplay}</td><td style="font-weight:bold;">${isScored ? r.participatedMonths + ' شهر' : '—'}</td>` : ''}
                            <td><span style="background:${g.color}22;color:${g.color};border:1px solid ${g.color}66;padding:2px 10px;border-radius:12px;font-size:.8rem;font-weight:bold;">${g.grade}</span></td>
                        </tr>`;
                    }).join('')}</tbody>
                </table>
            </div>
        </div>`;

    const isDark = !document.body.classList.contains('light-mode'), txtColor = isDark ? '#FFFFFF' : '#0B132B', gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
    window.mediaEvalChartInstance?.destroy();
    window.mediaEvalChartInstance = new Chart($('mediaEvalAdminChart').getContext('2d'), {
        type: 'bar',
        data: {
            labels: rows.map(r => `${r.name} (${r.status === 'scored' ? r.score + '%' : (r.status === 'not_participating' ? 'غير مشارك' : '—')})`),
            datasets: [{
                label: isAnnual ? 'متوسط التفاعل للآن %' : 'نسبة التقييم الإعلامي %',
                data: rows.map(r => r.status === 'scored' ? r.score : 0),
                backgroundColor: rows.map(r => r.status === 'scored' ? getEvalGradeInfo(r.score).color : 'rgba(100,116,139,0.28)'),
                borderRadius: 6, barThickness: 18
            }]
        },
        options: {
            devicePixelRatio: 3, indexAxis: 'y', responsive: true, maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    rtl: true,
                    callbacks: {
                        label: c => {
                            const r = rows[c.dataIndex];
                            if (r.status === 'not_participating') return ' غير مشارك';
                            if (r.status !== 'scored') return ' لم يُقيّم بعد';
                            return isAnnual
                                ? (isAnnualReady ? ` النسبة السنوية: ${r.annualPct}% (على ${r.participatedMonths} شهر)` : ` متوسط التفاعل للآن: ${r.score}% (على ${r.participatedMonths} شهر)`)
                                : ` التقييم: ${r.score}%`;
                        }
                    }
                }
            },
            scales: {
                x: { beginAtZero: true, max: 100, ticks: { color: txtColor, callback: v => v + '%' }, grid: { color: gridColor } },
                y: { ticks: { autoSkip: false, color: txtColor, font: { family: 'Segoe UI', size: 12, weight: 'bold' } }, grid: { display: false } }
            }
        }
    });
};

window.downloadMediaEvalPDF = function(yearKey, monthOrAnnual) {
    const canvas = $('mediaEvalAdminChart');
    if (!canvas) return window.showNotification("⚠️ يرجى الانتظار حتى يكتمل رسم التقييم!");
    const isAnnual = monthOrAnnual === 'annual';
    const isDark = !document.body.classList.contains('light-mode');
    const pageBg = isDark ? '#0B132B' : '#F0F8FF', cardBg = isDark ? '#1C2541' : '#FFFFFF';
    const txt = isDark ? '#FFFFFF' : '#0B132B', gold = isDark ? '#CAF0F8' : '#0077B6', brd = '#00B4D8';
    const sub = isAnnual ? `التقييم الإعلامي السنوي (متوسط التفاعل للآن) - سنة ${yearKey}` : `التقييم الإعلامي الشهري - شهر ${monthOrAnnual} لسنة ${yearKey}`;
    const img = canvas.toDataURL('image/png', 1);

    const html = `<div class="pdf-print-page" style="width:210mm;height:294mm;max-height:294mm;background:${pageBg};color:${txt};padding:12mm;box-sizing:border-box;font-family:'Tajawal','Segoe UI',Arial,sans-serif;direction:rtl;position:relative;margin:0 auto;overflow:hidden;"><div style="position:absolute;inset:4mm;border:2.5px solid ${brd};border-radius:14px;pointer-events:none;z-index:1;"></div><div style="position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:space-between;"><div><div style="background:${cardBg};border:1.5px solid ${brd};border-radius:12px;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><div><div style="font-size:16.5px;font-weight:800;color:${gold};">قسم الإعلام المركزي - تجمع شباب الشريعة (مديرية البصرة)</div><div style="font-size:13.5px;opacity:.9;margin-top:4px;font-weight:bold;">${sub}</div></div><img src="${LOGO_TAJAMMU}" style="width:56px;height:56px;border-radius:10px;border:1.5px solid ${brd};object-fit:cover;"></div><div style="background:${cardBg};border:1.5px solid ${brd};border-radius:14px;padding:18px;text-align:center;"><img src="${img}" style="max-width:100%;max-height:205mm;object-fit:contain;display:block;margin:0 auto;"></div></div><div style="border-top:1px dashed ${brd};padding-top:8px;display:flex;justify-content:space-between;font-size:12px;font-weight:bold;color:${gold};"><span>قسم الإعلام المركزي - مديرية البصرة</span><span>تاريخ التصدير: ${new Date().toISOString().split('T')[0]}</span></div></div></div>`;
    openFormPdfPreviewHtml(html, `التقييم_الإعلامي_${isAnnual ? 'السنوي_' + yearKey : 'شهر_' + monthOrAnnual + '_' + yearKey}.pdf`);
};

// ==================== 7. الرسوم البيانية للإدارة والمنصات والموجزات ====================
window._chartsScopeFilter = 'active'; // 'active' (الكادر الفعّال) | 'all' (جميع المسجلين)
window._kaderAnalyticsRecords = [];
window._kaderAllAnalyticsRecords = [];
window._kaderDrillState = { mode: 'members', filter: 'all', title: '', subtitle: '', lastRows: [] };

window.updateChartsSyncTimestamp = function() {
    const el = $('chartsLastSyncText');
    if (!el) return;
    const dt = window._membersLastSyncedAt || new Date();
    const timeStr = dt.toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    el.innerText = `محدّث تلقائياً من سجل الكادر • ${timeStr}`;
};

window.setChartsScopeFilter = function(scope) {
    window._chartsScopeFilter = scope === 'all' ? 'all' : 'active';
    $('chartsScopeActiveBtn')?.classList.toggle('active', window._chartsScopeFilter === 'active');
    $('chartsScopeAllBtn')?.classList.toggle('active', window._chartsScopeFilter === 'all');
    window.renderAnalyticsCharts();
};

window.syncChartsLive = async function(showToast = true) {
    const btn = $('liveSyncChartsBtn');
    if (btn) { btn.disabled = true; btn.innerText = '⏳ جاري التحديث...'; }
    const ok = await window.refreshMembersDatabaseSilently();
    if (ok) {
        window._lastDataSignature = window.computeCurrentDataSignature();
        if (!$('chartsScreen')?.classList.contains('hidden')) window.renderAnalyticsCharts();
        if (showToast) window.showNotification('✅ تم تحديث إحصائيات الكوادر من سجل الكادر بنجاح');
    } else if (showToast) {
        window.showNotification('⚠️ تعذر تحديث البيانات حالياً، حاول مجدداً');
    }
    if (btn) { btn.disabled = false; btn.innerText = '🔄 تحديث فوري'; }
};

window.openChartsScreen = async () => {
    hide('adminKaderListScreen');
    hide('adminScreen');
    show('chartsScreen');
    window.renderAnalyticsCharts();
    window.startAutoLiveStatsWatcher();
    await window.syncChartsLive(false);
};
window.goBackToAdminFromCharts = () => {
    window.closeKaderDrilldown?.();
    switchScreen('chartsScreen', 'adminKaderListScreen');
    window.buildAdminKaderButtons?.();
};

// أدوات تصنيف وتدقيق دقيقة ومرنة لبيانات سجل الكادر
function isKaderPlaceholder(val) {
    const s = window.lightNormalizeArabic(normDigits(val || '')).toLowerCase();
    return !s || ['-', '—', '–', 'لا يوجد', 'لايوجد', 'كلا', 'لا', 'بدون', 'ماكو', 'لاشيء', 'لا شيء', 'غير محدد', '0', 'none', 'null', 'n/a'].includes(s);
}

function getValidKaderDocEntries(list) {
    return (list || []).filter(item => {
        if (!item) return false;
        const hasTitle = !isKaderPlaceholder(item.title);
        const hasDoc = !isKaderPlaceholder(item.doc);
        const hasDate = !isKaderPlaceholder(item.date);
        return hasTitle || hasDoc || hasDate;
    });
}

function calculateExactKaderAge(rawVal) {
    const s = normDigits(rawVal || '');
    if (!s) return null;
    const today = new Date();
    const curY = today.getFullYear(), curM = today.getMonth() + 1, curD = today.getDate();

    let y = null, m = null, d = null;
    const ymd = s.match(/(19\d{2}|20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})/);
    const dmy = s.match(/(\d{1,2})[-/.](\d{1,2})[-/.](19\d{2}|20\d{2})/);
    if (ymd) { y = +ymd[1]; m = +ymd[2]; d = +ymd[3]; }
    else if (dmy) { d = +dmy[1]; m = +dmy[2]; y = +dmy[3]; }
    else {
        const ym = s.match(/(19\d{2}|20\d{2})/);
        if (ym) y = +ym[1];
    }
    if (!y || y < 1935 || y > curY) return null;
    let age = curY - y;
    if (m && d && (curM < m || (curM === m && curD < d))) age--;
    return (age >= 10 && age <= 95) ? age : null;
}

function getAgeBucketLabel(age) {
    if (age === null || age === undefined) return 'غير محدد';
    if (age < 20) return 'تحت 20 سنة';
    if (age <= 25) return '20 - 25 سنة';
    if (age <= 30) return '26 - 30 سنة';
    if (age <= 35) return '31 - 35 سنة';
    return 'فوق 35 سنة';
}

function classifyKaderMarital(rawVal) {
    if (isKaderPlaceholder(rawVal)) return 'غير محدد';
    const n = window.lightNormalizeArabic(rawVal);
    if (n.includes('متزوج')) return 'متزوج';
    if (n.includes('اعزب') || n.includes('عازب')) return 'أعزب';
    if (n.includes('خاطب') || n.includes('عاقد')) return 'خاطب / عاقد';
    if (n.includes('مطلق')) return 'مطلق';
    if (n.includes('ارمل')) return 'أرمل';
    return String(rawVal).trim();
}

function classifyKaderEducation(rawVal) {
    if (isKaderPlaceholder(rawVal)) return 'غير محدد';
    const n = window.lightNormalizeArabic(rawVal);
    if (/(دكتوراه|ماجستير|دراسات عليا|دبلوم عالي)/.test(n)) return 'دراسات عليا';
    if (/(طالب جامعي|طالب كليه|طالب معهد|مرحله|مستمر|يدرس)/.test(n)) return 'طالب جامعي';
    if (/(بكالوريوس|جامعي|كليه|هندسه|طب|قانون|تربيه|اداره واقتصاد|علوم|صيدله)/.test(n)) return 'بكالوريوس';
    if (/(دبلوم|معهد)/.test(n)) return 'دبلوم / معهد';
    if (/(اعداديه|سادس|مهني|تجاره|صناعه|ثانوي|زراعه)/.test(n)) return 'إعدادية / مهني';
    if (/(متوسطه|ثالث متوسط)/.test(n)) return 'متوسطة';
    if (/(ابتدائيه|يقرا ويكتب)/.test(n)) return 'ابتدائية فأدنى';
    return String(rawVal).trim();
}

function classifyKaderHousing(rawVal) {
    if (isKaderPlaceholder(rawVal)) return 'غير محدد';
    const n = window.lightNormalizeArabic(rawVal);
    if (n.includes('ملك')) return 'ملك';
    if (/(ايجار|مستاجر|مؤجر|اجار)/.test(n)) return 'إيجار';
    if (/(اهل|والد|عائله|مشترك|ابوه|ابيه|ذويه)/.test(n)) return 'سكن أهل / مشترك';
    if (/(تجاوز|عشوائي|زراعي|حواسم)/.test(n)) return 'تجاوز / زراعي';
    if (/(حكومي|وظيفي|وقف)/.test(n)) return 'سكن وظيفي / حكومي';
    return String(rawVal).trim();
}

function classifyPunishmentType(title) {
    const t = window.lightNormalizeArabic(title || '');
    if (t.includes('تنبيه')) return 'تنبيه';
    if (t.includes('توبيخ')) return 'توبيخ';
    if (t.includes('انذار')) return 'إنذار';
    if (t.includes('تجميد')) return 'تجميد';
    return String(title || 'عقوبة أخرى').trim();
}

function countKaderChildren(rawVal) {
    if (isKaderPlaceholder(rawVal)) return 0;
    const s = normDigits(rawVal);
    if (/^\d+$/.test(s)) return parseInt(s, 10);
    const cleaned = window.cleanChildrenNames(rawVal);
    if (isKaderPlaceholder(cleaned)) return 0;
    return cleaned.split(/\s+و\s+/).map(x => x.trim()).filter(Boolean).length;
}

function buildMemberAnalyticsRecord(alias, u) {
    const isActive = !window.isMemberInactive(alias, u);

    const rawMarital = u.basic?.find(b => b.label?.includes('الحالة'))?.val || '';
    const maritalCategory = classifyKaderMarital(rawMarital);

    const rawKids = u.basic?.find(b => b.label && (b.label.includes('أبناء') || b.label.includes('ابناء')))?.val || '';
    const childrenCount = countKaderChildren(rawKids);
    const childrenClean = childrenCount > 0 ? window.cleanChildrenNames(rawKids) : 'لا يوجد';

    const rawBirth = u.basic?.find(b => b.label?.includes('التولد'))?.val || '';
    const age = calculateExactKaderAge(rawBirth);
    const ageBucket = getAgeBucketLabel(age);

    const rawEdu = u.basic?.find(b => b.label?.includes('التحصيل'))?.val || '';
    const educationCategory = classifyKaderEducation(rawEdu);
    const isHigherEd = ['دراسات عليا', 'بكالوريوس', 'دبلوم / معهد', 'طالب جامعي'].includes(educationCategory);

    const rawHouseType = u.housing?.find(h => h.label?.includes('نوع السكن'))?.val || '';
    const housingCategory = classifyKaderHousing(rawHouseType);
    const housingAddress = u.housing?.find(h => h.label?.includes('معلومات السكن'))?.val || '-';

    const rawCourses = u.skills?.find(s => s.label?.includes('الدورات'))?.val || '';
    const hasCourses = !isKaderPlaceholder(rawCourses);

    const rawMil = u.skills?.find(s => s.label?.includes('عسكرية'))?.val || '';
    const normMil = window.lightNormalizeArabic(normDigits(rawMil));
    const milNumMatch = normMil.match(/\d+/);
    const hasMilitary = !isKaderPlaceholder(rawMil) && (normMil.includes('نعم') || (milNumMatch && parseInt(milNumMatch[0], 10) > 0));
    const militaryCount = hasMilitary ? (milNumMatch ? parseInt(milNumMatch[0], 10) : 1) : 0;

    const rawWeapons = u.skills?.find(s => s.label?.includes('أسلحة') || s.label?.includes('اسلحة'))?.val || '';
    const hasWeapons = !isKaderPlaceholder(rawWeapons);

    const workList = getValidKaderDocEntries(u.work);
    const hasWork = workList.length > 0;

    const punishmentsList = getValidKaderDocEntries(u.punishments).map(p => ({
        ...p,
        normType: classifyPunishmentType(p.title)
    }));
    const punishmentTypes = punishmentsList.map(p => p.normType);

    const awardsList = getValidKaderDocEntries(u.awards);

    return {
        alias,
        fullName: u.fullName || alias,
        isActive,
        maritalCategory,
        maritalRaw: isKaderPlaceholder(rawMarital) ? 'غير محدد' : String(rawMarital).trim(),
        childrenCount,
        childrenClean,
        birthRaw: isKaderPlaceholder(rawBirth) ? 'غير مسجل' : String(rawBirth).trim(),
        age,
        ageBucket,
        educationCategory,
        educationRaw: isKaderPlaceholder(rawEdu) ? 'غير محدد' : String(rawEdu).trim(),
        isHigherEd,
        housingCategory,
        housingRaw: isKaderPlaceholder(rawHouseType) ? 'غير محدد' : String(rawHouseType).trim(),
        housingAddress: isKaderPlaceholder(housingAddress) ? '-' : String(housingAddress).trim(),
        hasCourses,
        coursesRaw: hasCourses ? String(rawCourses).trim() : 'لا يوجد',
        hasMilitary,
        militaryCount,
        militaryRaw: hasMilitary ? String(rawMil).trim() : 'لا يوجد',
        hasWeapons,
        weaponsRaw: hasWeapons ? String(rawWeapons).trim() : 'لا يوجد',
        hasWork,
        workList,
        punishmentsList,
        punishmentsCount: punishmentsList.length,
        punishmentTypes,
        isCleanRecord: punishmentsList.length === 0,
        awardsList,
        awardsCount: awardsList.length
    };
}

function escapeHtmlAttr(str) {
    return String(str ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatDocsSummaryHtml(list) {
    if (!list?.length) return '<span style="opacity:.6;">لا يوجد</span>';
    return list.map(d => {
        const meta = [d.doc ? `كتاب: ${d.doc}` : '', d.date ? `تاريخ: ${d.date}` : ''].filter(Boolean).join(' • ');
        return `<div style="margin-bottom:3px;"><strong>${d.title || '—'}</strong>${meta ? ` <span style="font-size:.76rem;color:var(--text-muted);">(${meta})</span>` : ''}</div>`;
    }).join('');
}

function formatDocsSummaryText(list) {
    if (!list?.length) return 'لا يوجد';
    return list.map(d => {
        const meta = [d.doc, d.date].filter(Boolean).join(' - ');
        return meta ? `${d.title || '-'} (${meta})` : (d.title || '-');
    }).join(' | ');
}

window.renderAnalyticsCharts = function() {
    ['maritalChartInstance','ageChartInstance','educationChartInstance','housingChartInstance','trainingChartInstance','punishmentChartInstance','awardsChartInstance','penalizedMembersChartInstance']
        .forEach(k => { window[k]?.destroy(); window[k] = null; });

    const isDark = !document.body.classList.contains('light-mode');
    const txtColor = isDark ? '#FFFFFF' : '#0B132B';
    const gridColor = isDark ? 'rgba(135,206,235,0.12)' : 'rgba(0,119,182,0.10)';
    const cardStroke = isDark ? '#1C2541' : '#FFFFFF';

    const allRecords = Object.keys(window.MEMBERS_DATABASE || {})
        .sort((a, b) => a.localeCompare(b, 'ar'))
        .map(alias => buildMemberAnalyticsRecord(alias, window.MEMBERS_DATABASE[alias]));

    const activeRecords = allRecords.filter(r => r.isActive);
    const inactiveCount = allRecords.length - activeRecords.length;
    window._kaderAllAnalyticsRecords = allRecords;

    if ($('chartsScopeActiveBtn')) $('chartsScopeActiveBtn').innerText = `🟢 الكادر الفعّال فقط (${activeRecords.length})`;
    if ($('chartsScopeAllBtn')) $('chartsScopeAllBtn').innerText = `👥 جميع المسجلين (${allRecords.length})`;
    window.updateChartsSyncTimestamp();

    const records = (window._chartsScopeFilter === 'active' && activeRecords.length > 0) ? activeRecords : allRecords;
    window._kaderAnalyticsRecords = records;
    const totalMembers = records.length;

    const maritalCounts = {};
    const ageBuckets = { "تحت 20 سنة": 0, "20 - 25 سنة": 0, "26 - 30 سنة": 0, "31 - 35 سنة": 0, "فوق 35 سنة": 0 };
    const educationCounts = {};
    const housingCounts = {};
    const punishCounts = { "تنبيه": 0, "توبيخ": 0, "إنذار": 0, "تجميد": 0 };

    let totalAge = 0, ageCnt = 0, minAge = Infinity, maxAge = 0;
    let totalChildren = 0, higherEdCount = 0;
    let militaryCount = 0, totalMilitaryCourses = 0, weaponsCount = 0, coursesCount = 0, assignedWorkCount = 0;
    let cleanRecordCount = 0, totalPunishments = 0;
    let totalAwards = 0, honoredMembersCount = 0;

    records.forEach(r => {
        maritalCounts[r.maritalCategory] = (maritalCounts[r.maritalCategory] || 0) + 1;
        totalChildren += r.childrenCount;

        if (r.age !== null) {
            totalAge += r.age; ageCnt++;
            if (r.age < minAge) minAge = r.age;
            if (r.age > maxAge) maxAge = r.age;
            if (r.ageBucket in ageBuckets) ageBuckets[r.ageBucket]++;
        }

        educationCounts[r.educationCategory] = (educationCounts[r.educationCategory] || 0) + 1;
        if (r.isHigherEd) higherEdCount++;

        housingCounts[r.housingCategory] = (housingCounts[r.housingCategory] || 0) + 1;

        if (r.hasCourses) coursesCount++;
        if (r.hasMilitary) { militaryCount++; totalMilitaryCourses += r.militaryCount; }
        if (r.hasWeapons) weaponsCount++;
        if (r.hasWork) assignedWorkCount++;

        if (r.isCleanRecord) {
            cleanRecordCount++;
        } else {
            r.punishmentsList.forEach(p => {
                totalPunishments++;
                punishCounts[p.normType] = (punishCounts[p.normType] || 0) + 1;
            });
        }

        totalAwards += r.awardsCount;
        if (r.awardsCount > 0) honoredMembersCount++;
    });

    const pct = (part, whole) => whole ? Math.round((part / whole) * 100) : 0;
    const avgAge = ageCnt ? (totalAge / ageCnt).toFixed(1).replace(/\.0$/, '') : '0';
    const marriedCnt = maritalCounts['متزوج'] || 0;
    const singleCnt = maritalCounts['أعزب'] || 0;
    const cleanPct = pct(cleanRecordCount, totalMembers);
    const higherEdPct = pct(higherEdCount, totalMembers);

    // 0. بطاقات المؤشرات العلوية (KPIs) - كل بطاقة قابلة للنقر لفتح جدول الأسماء
    if ($('chartsKpiGrid')) {
        $('chartsKpiGrid').innerHTML = `
            <div class="panel-card saji-border kader-kpi-card" style="border-top-color:#00B4D8;" onclick="window.openKaderDrilldown('members', window._chartsScopeFilter === 'active' ? 'active' : 'all')">
                <span class="kader-kpi-label">👥 عدد الكادر (${window._chartsScopeFilter === 'active' ? 'الفعّال' : 'الكل'})</span>
                <span class="kader-kpi-val">${totalMembers}</span>
                <span class="kader-kpi-sub">فعّال: ${activeRecords.length} • غير فعّال: ${inactiveCount}</span>
                <span class="kader-kpi-hint">👆 عرض جدول الأسماء</span>
            </div>
            <div class="panel-card saji-border kader-kpi-card" style="border-top-color:#10b981;" onclick="window.openKaderDrilldown('age', 'all')">
                <span class="kader-kpi-label">🎂 متوسط الأعمار</span>
                <span class="kader-kpi-val" style="color:#10b981;">${avgAge} سنة</span>
                <span class="kader-kpi-sub">${ageCnt ? `الأصغر: ${minAge} • الأكبر: ${maxAge}` : 'لا توجد تواريخ تولد'}</span>
                <span class="kader-kpi-hint">👆 عرض الأعمار بالأسماء</span>
            </div>
            <div class="panel-card saji-border kader-kpi-card" style="border-top-color:#f59e0b;" onclick="window.openKaderDrilldown('marital', 'متزوج')">
                <span class="kader-kpi-label">💍 المتزوجون والأبناء</span>
                <span class="kader-kpi-val" style="color:#f59e0b;">${pct(marriedCnt, totalMembers)}%</span>
                <span class="kader-kpi-sub">متزوج: ${marriedCnt} • إجمالي الأبناء: ${totalChildren}</span>
                <span class="kader-kpi-hint">👆 عرض الأسماء والأبناء</span>
            </div>
            <div class="panel-card saji-border kader-kpi-card" style="border-top-color:#8b5cf6;" onclick="window.openKaderDrilldown('education', 'higher_yes')">
                <span class="kader-kpi-label">🎓 المستوى الجامعي</span>
                <span class="kader-kpi-val" style="color:#a78bfa;">${higherEdPct}%</span>
                <span class="kader-kpi-sub">${higherEdCount} من أصل ${totalMembers} (جامعة/معهد)</span>
                <span class="kader-kpi-hint">👆 من أكمل ومن لم يكمل</span>
            </div>
            <div class="panel-card saji-border kader-kpi-card" style="border-top-color:#0ea5e9;" onclick="window.openKaderDrilldown('awards', 'has_awards')">
                <span class="kader-kpi-label">🏅 كتب الشكر والتقدير</span>
                <span class="kader-kpi-val" style="color:#38bdf8;">${totalAwards}</span>
                <span class="kader-kpi-sub">حصل عليها ${honoredMembersCount} عضو</span>
                <span class="kader-kpi-hint">👆 عرض المكرّمين</span>
            </div>
            <div class="panel-card saji-border kader-kpi-card" style="border-top-color:${cleanPct >= 80 ? '#10b981' : '#ef4444'};" onclick="window.openKaderDrilldown('punishments', 'penalized')">
                <span class="kader-kpi-label">🛡️ السجل الانضباطي النظيف</span>
                <span class="kader-kpi-val" style="color:${cleanPct >= 80 ? '#10b981' : '#ef4444'};">${cleanPct}%</span>
                <span class="kader-kpi-sub">${cleanRecordCount} نظيف • إجمالي العقوبات: ${totalPunishments}</span>
                <span class="kader-kpi-hint">👆 عرض العقوبات والنظيف</span>
            </div>`;
    }

    // تحديث الملخصات النصية
    if ($('maritalSummaryVal')) $('maritalSummaryVal').innerText = `متزوج: ${marriedCnt} | أعزب: ${singleCnt} | أبناء: ${totalChildren}`;
    if ($('averageAgeVal')) $('averageAgeVal').innerText = ageCnt ? `${avgAge} سنة (من ${minAge} إلى ${maxAge})` : 'غير متوفر';

    const eduEntries = Object.entries(educationCounts).sort((a, b) => b[1] - a[1]);
    if ($('educationSummaryVal')) $('educationSummaryVal').innerText = eduEntries.length ? `${eduEntries[0][0]} (${eduEntries[0][1]} عضو)` : '-';

    const houseEntries = Object.entries(housingCounts).sort((a, b) => b[1] - a[1]);
    if ($('housingSummaryVal')) $('housingSummaryVal').innerText = houseEntries.length ? `${houseEntries[0][0]} (${pct(houseEntries[0][1], totalMembers)}%)` : '-';

    if ($('trainingSummaryVal')) $('trainingSummaryVal').innerText = `دورة عسكرية: ${militaryCount} (${totalMilitaryCourses} دورة) | مكلّفون: ${assignedWorkCount}`;
    if ($('punishmentSummaryVal')) $('punishmentSummaryVal').innerText = `${cleanPct}% (${cleanRecordCount} من ${totalMembers} بلا عقوبات)`;

    Chart.defaults.color = txtColor;
    Chart.defaults.font.family = 'Tajawal, Segoe UI, sans-serif';

    const barOpts = (horizontal = false, onBarClick = null) => ({
        devicePixelRatio: 3,
        indexAxis: horizontal ? 'y' : 'x',
        responsive: true,
        maintainAspectRatio: false,
        onClick: (_, elements) => {
            if (elements?.length && typeof onBarClick === 'function') onBarClick(elements[0].index);
        },
        plugins: {
            legend: { display: false },
            tooltip: {
                rtl: true,
                callbacks: {
                    label: c => {
                        const val = horizontal ? c.parsed.x : c.parsed.y;
                        return ` العدد: ${val} (${pct(val, totalMembers)}%) — اضغط لعرض الأسماء`;
                    }
                }
            }
        },
        scales: {
            x: { beginAtZero: true, grid: { color: horizontal ? gridColor : 'transparent', display: horizontal }, ticks: { stepSize: 1, color: txtColor, font: { weight: 'bold', size: 11 } } },
            y: { beginAtZero: true, grid: { color: horizontal ? 'transparent' : gridColor, display: !horizontal }, ticks: { autoSkip: false, stepSize: 1, color: txtColor, font: { weight: 'bold', size: 11 } } }
        }
    });

    const doughnutOpts = (centerTxt, onSliceClick = null) => ({
        devicePixelRatio: 3,
        responsive: true,
        maintainAspectRatio: false,
        cutout: '58%',
        onClick: (_, elements) => {
            if (elements?.length && typeof onSliceClick === 'function') onSliceClick(elements[0].index);
        },
        plugins: {
            legend: { position: 'bottom', rtl: true, labels: { color: txtColor, font: { weight: 'bold', size: 11.5 }, padding: 10, boxWidth: 13 } },
            tooltip: { rtl: true, callbacks: { label: c => ` ${c.label}: ${c.parsed} (${pct(c.parsed, totalMembers)}%) — اضغط لعرض الأسماء` } },
            centerText: { text: centerTxt, color: txtColor }
        }
    });

    // 1. مخطط الحالة الاجتماعية
    const maritalEntries = Object.entries(maritalCounts).sort((a, b) => b[1] - a[1]);
    if ($('maritalChart')) {
        window.maritalChartInstance = new Chart($('maritalChart').getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: maritalEntries.map(([k, v]) => `${k} (${v})`),
                datasets: [{ data: maritalEntries.map(x => x[1]), backgroundColor: ['#00B4D8', '#1C2541', '#10b981', '#f59e0b', '#8b5cf6', '#64748b'], borderWidth: 2, borderColor: cardStroke }]
            },
            options: doughnutOpts(`${totalMembers}\nعضو`, idx => {
                if (maritalEntries[idx]) window.openKaderDrilldown('marital', maritalEntries[idx][0]);
            })
        });
    }

    // 2. مخطط الفئات العمرية
    const ageBucketKeys = Object.keys(ageBuckets);
    if ($('ageChart')) {
        window.ageChartInstance = new Chart($('ageChart').getContext('2d'), {
            type: 'bar',
            data: {
                labels: ageBucketKeys,
                datasets: [{ label: 'عدد الكادر', data: Object.values(ageBuckets), backgroundColor: ['#38bdf8', '#00B4D8', '#0077B6', '#10b981', '#f59e0b'], borderRadius: 6, maxBarThickness: 38 }]
            },
            options: barOpts(false, idx => {
                if (ageBucketKeys[idx]) window.openKaderDrilldown('age', ageBucketKeys[idx]);
            })
        });
    }

    // 3. مخطط التحصيل الدراسي
    if ($('educationChart')) {
        window.educationChartInstance = new Chart($('educationChart').getContext('2d'), {
            type: 'bar',
            data: {
                labels: eduEntries.map(([k, v]) => `${k} (${v})`),
                datasets: [{ label: 'التحصيل الدراسي', data: eduEntries.map(x => x[1]), backgroundColor: eduEntries.map((_, i) => CHART_COLORS[i % CHART_COLORS.length]), borderRadius: 6, barThickness: 20 }]
            },
            options: barOpts(true, idx => {
                if (eduEntries[idx]) window.openKaderDrilldown('education', eduEntries[idx][0]);
            })
        });
    }

    // 4. مخطط نوع السكن
    if ($('housingChart')) {
        window.housingChartInstance = new Chart($('housingChart').getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: houseEntries.map(([k, v]) => `${k} (${v})`),
                datasets: [{ data: houseEntries.map(x => x[1]), backgroundColor: ['#10b981', '#f59e0b', '#00B4D8', '#ef4444', '#8b5cf6', '#64748b'], borderWidth: 2, borderColor: cardStroke }]
            },
            options: doughnutOpts(`${totalMembers}\nسكن`, idx => {
                if (houseEntries[idx]) window.openKaderDrilldown('housing', houseEntries[idx][0]);
            })
        });
    }

    // 5. مخطط التأهيل والتدريب والتكليفات
    if ($('trainingChart')) {
        const trainLabels = ['دورة عسكرية', 'إجادة الأسلحة', 'دورات ومهارات', 'مكلّف بمسؤولية'];
        const trainFilterKeys = ['military_yes', 'weapons_yes', 'courses_yes', 'work_yes'];
        const trainValues = [militaryCount, weaponsCount, coursesCount, assignedWorkCount];
        window.trainingChartInstance = new Chart($('trainingChart').getContext('2d'), {
            type: 'bar',
            data: {
                labels: trainLabels,
                datasets: [{ label: 'عدد الأعضاء', data: trainValues, backgroundColor: ['#10b981', '#0077B6', '#00B4D8', '#f59e0b'], borderRadius: 6, maxBarThickness: 42 }]
            },
            options: barOpts(false, idx => {
                if (trainFilterKeys[idx]) window.openKaderDrilldown('training', trainFilterKeys[idx]);
            })
        });
    }

    // 6. مخطط السجل الانضباطي (أنواع العقوبات)
    const punEntries = Object.entries(punishCounts);
    if ($('punishmentChart')) {
        window.punishmentChartInstance = new Chart($('punishmentChart').getContext('2d'), {
            type: 'bar',
            data: {
                labels: punEntries.map(([k]) => k),
                datasets: [{ label: 'عدد العقوبات', data: punEntries.map(x => x[1]), backgroundColor: ['#f59e0b', '#fb923c', '#ef4444', '#991b1b', '#8b5cf6'], borderRadius: 6, maxBarThickness: 42 }]
            },
            options: {
                ...barOpts(false, idx => {
                    if (punEntries[idx]) window.openKaderDrilldown('punishments', 'type:' + punEntries[idx][0]);
                }),
                plugins: {
                    legend: { display: false },
                    tooltip: { rtl: true, callbacks: { label: c => ` عدد العقوبات المسجلة: ${c.parsed.y} — اضغط لعرض الأسماء` } }
                }
            }
        });
    }

    // 7. لوحة التميز - كتب الشكر والتقدير
    const awardsSorted = records.slice().sort((a, b) => b.awardsCount - a.awardsCount || a.fullName.localeCompare(b.fullName, 'ar'));
    const topAwarded = awardsSorted.find(x => x.awardsCount > 0);
    if ($('awardsSummaryVal')) {
        $('awardsSummaryVal').innerText = topAwarded
            ? `إجمالي الشكر: ${totalAwards} | عدد المكرّمين: ${honoredMembersCount} | الأعلى: ${topAwarded.fullName} (${topAwarded.awardsCount})`
            : 'لا توجد كتب شكر مسجلة بعد';
    }

    const awardsWrap = $('awardsChartWrap');
    if (awardsWrap) {
        if (!awardsSorted.length) {
            awardsWrap.style.height = 'auto';
            awardsWrap.style.minHeight = '100px';
            awardsWrap.innerHTML = '<div class="text-center p-15" style="color:var(--text-muted);">لا توجد بيانات في سجل الكادر حالياً.</div>';
        } else {
            awardsWrap.style.height = Math.max(260, awardsSorted.length * 30) + 'px';
            awardsWrap.innerHTML = '<canvas id="awardsChart" style="cursor:pointer;"></canvas>';
            window.awardsChartInstance = new Chart($('awardsChart').getContext('2d'), {
                type: 'bar',
                data: {
                    labels: awardsSorted.map(r => `${r.fullName} (${r.awardsCount})`),
                    datasets: [{
                        label: 'كتب الشكر والتقدير',
                        data: awardsSorted.map(r => r.awardsCount),
                        backgroundColor: awardsSorted.map(r => r.awardsCount > 0 ? '#00B4D8' : 'rgba(148,163,184,0.3)'),
                        borderColor: awardsSorted.map(r => r.awardsCount > 0 ? '#0077B6' : '#94a3b8'),
                        borderWidth: 1.2,
                        borderRadius: 6,
                        barThickness: 18
                    }]
                },
                options: {
                    devicePixelRatio: 3,
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    onClick: (_, elements) => {
                        if (elements?.length) {
                            const rec = awardsSorted[elements[0].index];
                            window.openKaderDrilldown('awards', rec?.awardsCount > 0 ? 'has_awards' : 'no_awards', rec?.fullName || '');
                        }
                    },
                    plugins: {
                        legend: { display: false },
                        tooltip: { rtl: true, callbacks: { label: c => ` عدد كتب الشكر والشهادات: ${c.parsed.x} — اضغط للتفاصيل` } }
                    },
                    scales: {
                        x: { beginAtZero: true, ticks: { stepSize: 1, color: txtColor, font: { weight: 'bold' } }, grid: { color: gridColor } },
                        y: { ticks: { autoSkip: false, color: txtColor, font: { weight: 'bold', size: 12 } }, grid: { display: false } }
                    }
                }
            });
        }
    }

    // 8. قائمة من حصلوا على عقوبات (أسفل شهادات الشكر مباشرة)
    const penalizedRecords = records
        .filter(r => r.punishmentsCount > 0)
        .sort((a, b) => b.punishmentsCount - a.punishmentsCount || a.fullName.localeCompare(b.fullName, 'ar'));

    if ($('penalizedMembersSummaryVal')) {
        $('penalizedMembersSummaryVal').innerText = penalizedRecords.length
            ? `عدد الحاصلين على عقوبات: ${penalizedRecords.length} عضو | إجمالي العقوبات: ${totalPunishments} | السجل النظيف: ${cleanRecordCount} عضو`
            : `ممتاز! جميع الأعضاء (${totalMembers}) بسجل انضباطي نظيف (0 عقوبات)`;
    }

    const penWrap = $('penalizedMembersChartWrap');
    if (penWrap) {
        if (!penalizedRecords.length) {
            penWrap.style.height = 'auto';
            penWrap.style.minHeight = '80px';
            penWrap.innerHTML = `<div class="inset-pill text-center" style="display:block;padding:18px;color:#10b981;font-weight:800;background:rgba(16,185,129,0.1);border-color:rgba(16,185,129,0.35);margin:0;">🛡️ ممتاز! لا توجد أي عقوبات مسجلة على الكوادر ضمن هذا النطاق.</div>`;
        } else {
            penWrap.style.height = Math.max(180, penalizedRecords.length * 34) + 'px';
            penWrap.innerHTML = '<canvas id="penalizedMembersChart" style="cursor:pointer;"></canvas>';
            window.penalizedMembersChartInstance = new Chart($('penalizedMembersChart').getContext('2d'), {
                type: 'bar',
                data: {
                    labels: penalizedRecords.map(r => `${r.fullName} (${r.punishmentsCount} عقوبة)`),
                    datasets: [{
                        label: 'عدد العقوبات',
                        data: penalizedRecords.map(r => r.punishmentsCount),
                        backgroundColor: penalizedRecords.map(r => r.punishmentsCount >= 3 ? '#991b1b' : r.punishmentsCount === 2 ? '#ef4444' : '#f59e0b'),
                        borderColor: '#b91c1c',
                        borderWidth: 1.2,
                        borderRadius: 6,
                        barThickness: 18
                    }]
                },
                options: {
                    devicePixelRatio: 3,
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    onClick: (_, elements) => {
                        if (elements?.length) {
                            const rec = penalizedRecords[elements[0].index];
                            window.openKaderDrilldown('punishments', 'penalized', rec?.fullName || '');
                        }
                    },
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            rtl: true,
                            callbacks: {
                                label: c => {
                                    const rec = penalizedRecords[c.dataIndex];
                                    const typesStr = rec ? [...new Set(rec.punishmentTypes)].join('، ') : '';
                                    return ` العقوبات: ${c.parsed.x} (${typesStr}) — اضغط لعرض التفاصيل`;
                                }
                            }
                        }
                    },
                    scales: {
                        x: { beginAtZero: true, ticks: { stepSize: 1, color: txtColor, font: { weight: 'bold' } }, grid: { color: gridColor } },
                        y: { ticks: { autoSkip: false, color: txtColor, font: { weight: 'bold', size: 12 } }, grid: { display: false } }
                    }
                }
            });
        }
    }
};

// ==================== نافذة عرض جدول الأسماء والتفاصيل (Drill-Down) ====================
function getKaderDrillConfig(mode) {
    const recs = window._kaderAnalyticsRecords || [];
    const allRecs = window._kaderAllAnalyticsRecords || recs;

    if (mode === 'members') {
        const actCnt = allRecs.filter(r => r.isActive).length;
        const inactCnt = allRecs.length - actCnt;
        return {
            title: '👥 سجل الكوادر وحالة الفعالية',
            subtitle: 'عرض تفصيلي لجميع المسجلين وحالة كل عضو في السجل',
            source: allRecs,
            columns: ['ت', 'الاسم', 'الحالة', 'العمر / التحصيل'],
            filters: [
                { key: 'all', label: `الكل (${allRecs.length})` },
                { key: 'active', label: `🟢 فعّال فقط (${actCnt})` },
                { key: 'inactive', label: `🔴 غير فعّال (${inactCnt})` }
            ],
            match: (r, fk) => fk === 'all' ? true : fk === 'active' ? r.isActive : !r.isActive,
            renderRow: r => ({
                badgeHtml: r.isActive ? '<span class="drill-badge drill-badge-green">🟢 فعّال</span>' : '<span class="drill-badge drill-badge-red">🔴 غير فعّال</span>',
                detailHtml: `${r.age !== null ? r.age + ' سنة' : 'العمر غير مسجل'} • ${r.educationRaw}`,
                plainText: `${r.fullName} — ${r.isActive ? 'فعّال' : 'غير فعّال'} (${r.educationRaw})`
            })
        };
    }

    if (mode === 'marital') {
        const cats = {};
        recs.forEach(r => cats[r.maritalCategory] = (cats[r.maritalCategory] || 0) + 1);
        return {
            title: '💍 تفاصيل الحالة الاجتماعية والأبناء',
            subtitle: 'أسماء الكوادر حسب الحالة الاجتماعية وعدد وأسماء الأبناء',
            source: recs,
            columns: ['ت', 'الاسم', 'الحالة الاجتماعية', 'الأبناء'],
            filters: [
                { key: 'all', label: `الكل (${recs.length})` },
                ...Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ key: k, label: `${k} (${v})` }))
            ],
            match: (r, fk) => fk === 'all' ? true : r.maritalCategory === fk,
            renderRow: r => ({
                badgeHtml: `<span class="drill-badge ${r.maritalCategory === 'متزوج' ? 'drill-badge-green' : 'drill-badge-blue'}">${r.maritalCategory}</span>`,
                detailHtml: r.childrenCount > 0 ? `<strong>${r.childrenCount}</strong> (${r.childrenClean})` : '<span style="opacity:.65;">لا يوجد</span>',
                plainText: `${r.fullName} — ${r.maritalCategory}${r.childrenCount > 0 ? ` (الأبناء: ${r.childrenCount} - ${r.childrenClean})` : ''}`
            })
        };
    }

    if (mode === 'age') {
        const buckets = ['تحت 20 سنة', '20 - 25 سنة', '26 - 30 سنة', '31 - 35 سنة', 'فوق 35 سنة', 'غير محدد'];
        return {
            title: '🎂 تفاصيل أعمار وتواليد الكوادر',
            subtitle: 'الأسماء مرتّبة مع تاريخ التولد والعمر الدقيق',
            source: recs.slice().sort((a, b) => (a.age ?? 999) - (b.age ?? 999)),
            columns: ['ت', 'الاسم', 'العمر / الفئة', 'تاريخ التولد'],
            filters: [
                { key: 'all', label: `الكل (${recs.length})` },
                ...buckets.map(b => ({ key: b, label: `${b} (${recs.filter(r => r.ageBucket === b).length})` })).filter(f => !f.label.endsWith('(0)'))
            ],
            match: (r, fk) => fk === 'all' ? true : r.ageBucket === fk,
            renderRow: r => ({
                badgeHtml: r.age !== null
                    ? `<span class="drill-badge drill-badge-blue">${r.age} سنة (${r.ageBucket})</span>`
                    : '<span class="drill-badge drill-badge-amber">غير محدد</span>',
                detailHtml: `<span style="direction:ltr;display:inline-block;">${r.birthRaw}</span>`,
                plainText: `${r.fullName} — ${r.age !== null ? r.age + ' سنة' : 'غير محدد'} (${r.birthRaw})`
            })
        };
    }

    if (mode === 'education') {
        const hiCnt = recs.filter(r => r.isHigherEd).length;
        const nonHiCnt = recs.length - hiCnt;
        const cats = {};
        recs.forEach(r => cats[r.educationCategory] = (cats[r.educationCategory] || 0) + 1);
        return {
            title: '🎓 تفاصيل التحصيل الدراسي للكوادر',
            subtitle: 'تحديد واضح لمن أكمل/يدرس مستوى جامعي أو معهد ومن هو دون ذلك',
            source: recs,
            columns: ['ت', 'الاسم', 'المستوى الدراسي', 'التحصيل كما في السجل'],
            filters: [
                { key: 'all', label: `الكل (${recs.length})` },
                { key: 'higher_yes', label: `🎓 جامعي / معهد (${hiCnt})` },
                { key: 'higher_no', label: `📘 دون الجامعي (${nonHiCnt})` },
                ...Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ key: k, label: `${k} (${v})` }))
            ],
            match: (r, fk) => fk === 'all' ? true : fk === 'higher_yes' ? r.isHigherEd : fk === 'higher_no' ? !r.isHigherEd : r.educationCategory === fk,
            renderRow: r => ({
                badgeHtml: `<span class="drill-badge ${r.isHigherEd ? 'drill-badge-green' : 'drill-badge-amber'}">${r.educationCategory}</span>`,
                detailHtml: r.educationRaw,
                plainText: `${r.fullName} — ${r.educationCategory} (${r.educationRaw})`
            })
        };
    }

    if (mode === 'housing') {
        const cats = {};
        recs.forEach(r => cats[r.housingCategory] = (cats[r.housingCategory] || 0) + 1);
        return {
            title: '🏠 تفاصيل نوع وعنوان السكن للكوادر',
            subtitle: 'أسماء الكوادر مصنّفة حسب نوع السكن',
            source: recs,
            columns: ['ت', 'الاسم', 'نوع السكن', 'معلومات السكن'],
            filters: [
                { key: 'all', label: `الكل (${recs.length})` },
                ...Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ key: k, label: `${k} (${v})` }))
            ],
            match: (r, fk) => fk === 'all' ? true : r.housingCategory === fk,
            renderRow: r => ({
                badgeHtml: `<span class="drill-badge ${r.housingCategory === 'ملك' ? 'drill-badge-green' : r.housingCategory === 'إيجار' ? 'drill-badge-amber' : 'drill-badge-blue'}">${r.housingCategory}</span>`,
                detailHtml: r.housingAddress,
                plainText: `${r.fullName} — ${r.housingCategory} (${r.housingAddress})`
            })
        };
    }

    if (mode === 'training') {
        const milY = recs.filter(r => r.hasMilitary).length;
        const milN = recs.length - milY;
        const wepY = recs.filter(r => r.hasWeapons).length;
        const wepN = recs.length - wepY;
        const crsY = recs.filter(r => r.hasCourses).length;
        const crsN = recs.length - crsY;
        const wrkY = recs.filter(r => r.hasWork).length;
        const wrkN = recs.length - wrkY;
        return {
            title: '🎖️ تفاصيل التأهيل والتدريب والتكليفات',
            subtitle: 'فرز دقيق لمن أكمل الدورات والتكليفات ومن لم يكملها بعد',
            source: recs,
            columns: ['ت', 'الاسم', 'الحالة', 'التفاصيل من السجل'],
            filters: [
                { key: 'military_yes', label: `✅ لديه دورة عسكرية (${milY})` },
                { key: 'military_no', label: `❌ بدون دورة عسكرية (${milN})` },
                { key: 'weapons_yes', label: `✅ يجيد الأسلحة (${wepY})` },
                { key: 'weapons_no', label: `❌ لا يجيد الأسلحة (${wepN})` },
                { key: 'courses_yes', label: `✅ لديه دورات (${crsY})` },
                { key: 'courses_no', label: `❌ بدون دورات (${crsN})` },
                { key: 'work_yes', label: `✅ مكلّف بمسؤولية (${wrkY})` },
                { key: 'work_no', label: `❌ غير مكلّف (${wrkN})` },
                { key: 'all', label: `الكل (${recs.length})` }
            ],
            match: (r, fk) => {
                if (fk === 'military_yes') return r.hasMilitary;
                if (fk === 'military_no') return !r.hasMilitary;
                if (fk === 'weapons_yes') return r.hasWeapons;
                if (fk === 'weapons_no') return !r.hasWeapons;
                if (fk === 'courses_yes') return r.hasCourses;
                if (fk === 'courses_no') return !r.hasCourses;
                if (fk === 'work_yes') return r.hasWork;
                if (fk === 'work_no') return !r.hasWork;
                return true;
            },
            renderRow: (r, fk) => {
                if (fk === 'military_yes' || fk === 'military_no') {
                    return {
                        badgeHtml: r.hasMilitary ? `<span class="drill-badge drill-badge-green">✅ مكمل (${r.militaryCount})</span>` : '<span class="drill-badge drill-badge-red">❌ لم يكمل</span>',
                        detailHtml: r.militaryRaw,
                        plainText: `${r.fullName} — دورة عسكرية: ${r.hasMilitary ? r.militaryRaw : 'لا يوجد'}`
                    };
                }
                if (fk === 'weapons_yes' || fk === 'weapons_no') {
                    return {
                        badgeHtml: r.hasWeapons ? '<span class="drill-badge drill-badge-green">✅ يجيد</span>' : '<span class="drill-badge drill-badge-red">❌ لا يوجد</span>',
                        detailHtml: r.weaponsRaw,
                        plainText: `${r.fullName} — الأسلحة: ${r.weaponsRaw}`
                    };
                }
                if (fk === 'courses_yes' || fk === 'courses_no') {
                    return {
                        badgeHtml: r.hasCourses ? '<span class="drill-badge drill-badge-green">✅ لديه دورات</span>' : '<span class="drill-badge drill-badge-red">❌ بدون دورات</span>',
                        detailHtml: r.coursesRaw,
                        plainText: `${r.fullName} — الدورات: ${r.coursesRaw}`
                    };
                }
                if (fk === 'work_yes' || fk === 'work_no') {
                    return {
                        badgeHtml: r.hasWork ? `<span class="drill-badge drill-badge-green">✅ مكلّف (${r.workList.length})</span>` : '<span class="drill-badge drill-badge-amber">❌ غير مكلّف</span>',
                        detailHtml: formatDocsSummaryHtml(r.workList),
                        plainText: `${r.fullName} — المسؤوليات: ${formatDocsSummaryText(r.workList)}`
                    };
                }
                const flags = [
                    r.hasMilitary ? 'عسكرية ✅' : 'عسكرية ❌',
                    r.hasWeapons ? 'أسلحة ✅' : 'أسلحة ❌',
                    r.hasCourses ? 'دورات ✅' : 'دورات ❌',
                    r.hasWork ? 'تكليف ✅' : 'تكليف ❌'
                ].join(' | ');
                return {
                    badgeHtml: `<span class="drill-badge drill-badge-blue">${[r.hasMilitary, r.hasWeapons, r.hasCourses, r.hasWork].filter(Boolean).length}/4</span>`,
                    detailHtml: flags,
                    plainText: `${r.fullName} — ${flags}`
                };
            }
        };
    }

    if (mode === 'punishments') {
        const penRecs = recs.filter(r => r.punishmentsCount > 0);
        const cleanRecs = recs.filter(r => r.isCleanRecord);
        const typeSet = new Set();
        penRecs.forEach(r => r.punishmentTypes.forEach(t => typeSet.add(t)));
        const typeFilters = Array.from(typeSet).map(t => ({
            key: 'type:' + t,
            label: `📌 ${t} (${penRecs.filter(r => r.punishmentTypes.includes(t)).length})`
        }));
        return {
            title: '🛡️ تفاصيل السجل الانضباطي والعقوبات',
            subtitle: 'أسماء الحاصلين على عقوبات وتفاصيلها مقارنةً بأصحاب السجل النظيف',
            source: recs.slice().sort((a, b) => b.punishmentsCount - a.punishmentsCount || a.fullName.localeCompare(b.fullName, 'ar')),
            columns: ['ت', 'الاسم', 'الحالة / العدد', 'تفاصيل العقوبات'],
            filters: [
                { key: 'penalized', label: `⚠️ حاصلون على عقوبات (${penRecs.length})` },
                { key: 'clean', label: `🛡️ سجل نظيف (${cleanRecs.length})` },
                ...typeFilters,
                { key: 'all', label: `الكل (${recs.length})` }
            ],
            match: (r, fk) => {
                if (fk === 'penalized') return r.punishmentsCount > 0;
                if (fk === 'clean') return r.isCleanRecord;
                if (fk.startsWith('type:')) return r.punishmentTypes.includes(fk.slice(5));
                return true;
            },
            renderRow: r => ({
                badgeHtml: r.punishmentsCount > 0
                    ? `<span class="drill-badge drill-badge-red">⚠️ ${r.punishmentsCount} عقوبة</span>`
                    : '<span class="drill-badge drill-badge-green">🛡️ سجل نظيف</span>',
                detailHtml: formatDocsSummaryHtml(r.punishmentsList),
                plainText: `${r.fullName} — ${r.punishmentsCount > 0 ? `${r.punishmentsCount} عقوبة: ${formatDocsSummaryText(r.punishmentsList)}` : 'سجل نظيف'}`
            })
        };
    }

    // awards
    const hasAw = recs.filter(r => r.awardsCount > 0);
    const noAw = recs.filter(r => r.awardsCount === 0);
    return {
        title: '🏆 تفاصيل كتب الشكر والتقدير',
        subtitle: 'ترتيب الكوادر الحاصلين على كتب الشكر والشهادات وتفاصيلها',
        source: recs.slice().sort((a, b) => b.awardsCount - a.awardsCount || a.fullName.localeCompare(b.fullName, 'ar')),
        columns: ['ت', 'الاسم', 'عدد الشكر', 'تفاصيل كتب الشكر'],
        filters: [
            { key: 'has_awards', label: `🏆 حاصلون على شكر (${hasAw.length})` },
            { key: 'no_awards', label: `— بدون كتب شكر (${noAw.length})` },
            { key: 'all', label: `الكل (${recs.length})` }
        ],
        match: (r, fk) => fk === 'has_awards' ? r.awardsCount > 0 : fk === 'no_awards' ? r.awardsCount === 0 : true,
        renderRow: r => ({
            badgeHtml: r.awardsCount > 0
                ? `<span class="drill-badge drill-badge-green">🏆 ${r.awardsCount} كتاب شكر</span>`
                : '<span class="drill-badge drill-badge-amber">لا يوجد</span>',
            detailHtml: formatDocsSummaryHtml(r.awardsList),
            plainText: `${r.fullName} — ${r.awardsCount > 0 ? `${r.awardsCount} شكر: ${formatDocsSummaryText(r.awardsList)}` : 'لا يوجد'}`
        })
    };
}

window.openKaderDrilldown = function(mode, initialFilter = 'all', initialSearch = '') {
    const cfg = getKaderDrillConfig(mode);
    const validFilter = cfg.filters.some(f => f.key === initialFilter) ? initialFilter : (cfg.filters[0]?.key || 'all');
    window._kaderDrillState = { mode, filter: validFilter, title: cfg.title, subtitle: cfg.subtitle, lastRows: [] };

    if ($('kaderDrillTitle')) $('kaderDrillTitle').innerText = cfg.title;
    if ($('kaderDrillSubtitle')) $('kaderDrillSubtitle').innerText = cfg.subtitle;
    if ($('kaderDrillSearchInput')) $('kaderDrillSearchInput').value = initialSearch || '';

    const filterBar = $('kaderDrillFilterBar');
    if (filterBar) {
        filterBar.innerHTML = cfg.filters.map(f =>
            `<button type="button" class="drill-filter-chip ${f.key === validFilter ? 'active' : ''}" data-fk="${escapeHtmlAttr(f.key)}" onclick="window.setKaderDrillFilter(this.getAttribute('data-fk'))">${f.label}</button>`
        ).join('');
    }

    window.renderKaderDrilldownTable();
    show('kaderStatsDrilldownModal');
};

window.setKaderDrillFilter = function(filterKey) {
    window._kaderDrillState.filter = filterKey;
    document.querySelectorAll('#kaderDrillFilterBar .drill-filter-chip').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-fk') === filterKey);
    });
    window.renderKaderDrilldownTable();
};

window.renderKaderDrilldownTable = function() {
    const st = window._kaderDrillState;
    const cfg = getKaderDrillConfig(st.mode);
    const term = window.lightNormalizeArabic($('kaderDrillSearchInput')?.value || '');

    const matched = cfg.source.filter(r => cfg.match(r, st.filter)).map(r => {
        const rendered = cfg.renderRow(r, st.filter);
        return { rec: r, ...rendered };
    }).filter(item => {
        if (!term) return true;
        return window.lightNormalizeArabic(item.plainText).includes(term);
    });

    st.lastRows = matched;
    if ($('kaderDrillCountBadge')) $('kaderDrillCountBadge').innerText = `${matched.length} عضو`;
    if ($('kaderDrillThead')) {
        $('kaderDrillThead').innerHTML = `<tr>${cfg.columns.map((c, i) => `<th style="${i === 1 || i === 3 ? 'text-align:right;' : ''}">${c}</th>`).join('')}</tr>`;
    }
    if ($('kaderDrillTbody')) {
        $('kaderDrillTbody').innerHTML = !matched.length
            ? `<tr><td colspan="${cfg.columns.length}" style="padding:24px;color:var(--text-muted);font-weight:700;">لا توجد نتائج مطابقة في هذا التصنيف.</td></tr>`
            : matched.map((item, idx) => `<tr>
                <td style="font-weight:800;width:44px;">${idx + 1}</td>
                <td style="font-weight:800;text-align:right;white-space:nowrap;">${item.rec.fullName}</td>
                <td style="white-space:nowrap;">${item.badgeHtml}</td>
                <td style="text-align:right;font-size:.83rem;line-height:1.55;">${item.detailHtml}</td>
            </tr>`).join('');
    }
};

window.copyKaderDrilldownList = function() {
    const st = window._kaderDrillState;
    if (!st.lastRows?.length) return window.showNotification('⚠️ لا توجد أسماء لنسخها في القائمة الحالية');
    const activeChip = document.querySelector('#kaderDrillFilterBar .drill-filter-chip.active')?.innerText || '';
    const header = `${st.title}${activeChip ? ' — ' + activeChip : ''}\n==============================`;
    const body = st.lastRows.map((item, i) => `${i + 1}. ${item.plainText}`).join('\n');
    copyTextUniversal(`${header}\n${body}`, () => window.showNotification(`تم نسخ (${st.lastRows.length}) اسم بنجاح 📋✅`));
};

window.closeKaderDrilldown = () => hide('kaderStatsDrilldownModal');

window.openSocialModal = function(platform) {
    hide('sidebarPanel');
    const titles = { tajammu: 'تجمع شباب الشريعة', scouts: 'كشافة الإمام الحسين', trend: 'منصة ترند الإعلامية' };
    $('socialModalTitle').innerText = titles[platform] || '';
    $('socialLinksContainer').innerHTML = (SOCIAL_LINKS[platform] || []).map(l => `<a href="${l.url}" target="_blank" class="name-panel-btn block-link">${l.name}</a>`).join('');
    show('socialLinksModal');
};
window.closeSocialModal = () => hide('socialLinksModal');

window.navigateToMediaCentral = () => switchScreen('adminScreen', 'mediaCentralScreen');
window.goBackToAdminFromMedia = () => switchScreen('mediaCentralScreen', 'adminScreen');
window.navigateToAnnualSummaries = () => switchScreen('mediaCentralScreen', 'annualSummariesScreen');
window.goBackToMediaFromSummaries = () => switchScreen('annualSummariesScreen', 'mediaCentralScreen');

window.openSummaryModal = function(year) {
    window.currentSummaryYear = year; window.isSummaryAutoFlip = false; window.stopPdfAutoSlideShow();
    switchScreen('annualSummariesScreen', 'summaryPresentationScreen');
    $('summaryPageTitle').innerText = 'موجز أنشطة ' + year;
    hide('slideSpeedSelect'); hide('pdfAutoSlideContainer');
    if ($('summarySlideIframe')) { show('summarySlideIframe'); $('summarySlideIframe').src = SUMMARY_LINKS[year].pdfPreview; }
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.changeSlideAutoSpeed = function(ms) {
    const year = window.currentSummaryYear, speed = parseInt(ms, 10) || 5000;
    if (!year || !window.isSummaryAutoFlip) return;
    if (!SUMMARY_LINKS[year].isLargeFile && $('summarySlideIframe')) $('summarySlideIframe').src = `https://docs.google.com/presentation/d/${SUMMARY_LINKS[year].slideId}/embed?start=true&loop=true&delayms=${speed}`;
};

window.stopPdfAutoSlideShow = () => { clearInterval(window.pdfSlideState.timer); window.pdfSlideState = { pdfDoc: null, pageNum: 1, timer: null, isRendering: false }; };
window.closeSummaryModal = () => { window.stopPdfAutoSlideShow(); if ($('summarySlideIframe')) $('summarySlideIframe').src = ''; switchScreen('summaryPresentationScreen', 'annualSummariesScreen'); };

function clearSilentDownloadIframes() {
    window.cleanupPptDownloadState?.();
    const sf = $('pptSilentDownloadFrame');
    if (sf) { try { sf.src = 'about:blank'; sf.removeAttribute('src'); } catch {} }
    document.querySelectorAll('iframe').forEach(fr => {
        const s = fr.getAttribute('src') || '';
        if (s.includes('/export/pptx') || s.includes('export=download')) {
            try { fr.src = 'about:blank'; fr.removeAttribute('src'); if (fr.id !== 'pptSilentDownloadFrame') fr.remove(); } catch {}
        }
    });
}
window.cleanupPptDownloadState = () => {
    const c = window.pptDownloadController;
    clearInterval(c.timer); clearTimeout(c.finishTimer); c.timer = c.finishTimer = null;
    if (c.iframe) { try { c.iframe.src = 'about:blank'; c.iframe.remove(); } catch {} c.iframe = null; }
};

// ==================== 8. سجلات الحضور (بصمة الباب + الحضور عبر الفورما) ====================
window.formAttendanceRecords = [];
window.formAttendanceTree = {};

window.navigateToAttendanceLogs = () => {
    switchScreen('adminScreen', 'attendanceLogsScreen');
    window.renderAttendanceCategories();
};

window.goBackToAdminFromLogs = () => {
    hide('attendanceRefreshBtn');
    switchScreen('attendanceLogsScreen', 'adminScreen');
};

window.renderAttendanceCategories = function() {
    show('attendanceCategoryContainer');
    hide('attendanceMonthsContainer');
    hide('attendanceDaysContainer');
    hide('formAttendanceContainer');
    hide('attendanceRefreshBtn');
    $('attendanceScreenTitle').innerText = "سجلات الحضور";
    $('attendanceBackBtn').onclick = window.goBackToAdminFromLogs;
};

// -------------------- أ) قسم بصمة الباب (نفس المجلدات والعمل دون تغيير) --------------------
window.openDoorAttendanceSection = function() {
    hide('attendanceCategoryContainer');
    hide('formAttendanceContainer');
    hide('attendanceRefreshBtn');
    window.fetchAndBuildAttendanceButtons();
};

window.fetchAndBuildAttendanceButtons = function() {
    const mc = $('attendanceMonthsContainer');
    mc.innerHTML = window.getNiceLoaderHtml("جاري جلب سجلات بصمة الباب...");
    show('attendanceMonthsContainer'); hide('attendanceDaysContainer');
    $('attendanceScreenTitle').innerText = "سجلات بصمة الباب (الأشهر)";
    $('attendanceBackBtn').onclick = window.renderAttendanceCategories;

    fetch(GAS_API_URL).then(r => r.json()).then(data => {
        window.groupedAttendanceData = {};
        if (data.error) return mc.innerHTML = `<div class="text-center p-15" style="color:var(--error);grid-column:1/-1;">حدث خطأ: ${data.error}</div>`;
        if (!data?.length) return mc.innerHTML = '<div class="text-center p-15" style="grid-column:1/-1;">لا توجد سجلات مؤرشفة.</div>';
        window.fetchedAttendanceLogs = data;
        data.forEach((log, i) => {
            const clean = String(log.date).split('T')[0], p = clean.split('-');
            if (p.length === 3) (window.groupedAttendanceData[`شهر ${parseInt(p[1])} - ${p[0]}`] ||= []).push({ ...log, originalIndex: i, cleanDate: clean });
        });
        window.renderMonthsFolders();
    }).catch(() => mc.innerHTML = '<div class="text-center p-15" style="color:var(--error);grid-column:1/-1;">فشل الاتصال بقاعدة البيانات! ⚠️</div>');
};

window.renderMonthsFolders = function() {
    const mc = $('attendanceMonthsContainer');
    show('attendanceMonthsContainer'); hide('attendanceDaysContainer');
    $('attendanceScreenTitle').innerText = "سجلات بصمة الباب (الأشهر)";
    $('attendanceBackBtn').onclick = window.renderAttendanceCategories;
    mc.innerHTML = '';
    Object.keys(window.groupedAttendanceData).reverse().forEach(mk => {
        const b = document.createElement('button'); b.className = 'panel-card square-btn saji-hover-card';
        b.innerHTML = `<div class="card-icon">📁</div><h3 style="direction:ltr;">${mk}</h3>`;
        b.onclick = () => window.renderDaysCapsules(mk); mc.appendChild(b);
    });
};

window.renderDaysCapsules = function(mk) {
    hide('attendanceMonthsContainer'); show('attendanceDaysContainer');
    $('attendanceScreenTitle').innerText = "بصمة الباب - تفاصيل الشهر";
    $('attendanceBackBtn').onclick = window.renderMonthsFolders;
    const btns = window.groupedAttendanceData[mk].slice().reverse().map(l =>
        `<button class="panel-btn saji-hover-card" style="border-radius:12px;padding:10px;display:flex;flex-direction:column;align-items:center;line-height:1.4;" onclick="window.openAttendanceDetailModal(${l.originalIndex})"><strong style="font-size:1rem;">${l.day}</strong><span style="font-size:.75rem;color:var(--gold);">${l.cleanDate}</span></button>`
    ).join('');
    $('attendanceDaysContainer').innerHTML = `<div class="open-folder-container"><div class="open-folder-header"><div class="folder-tab">📂 سجلات ${mk}</div></div><div class="open-folder-body"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;">${btns}</div></div></div>`;
};

window.openAttendanceDetailModal = idx => {
    const l = window.fetchedAttendanceLogs[idx]; if (!l) return;
    $('attendanceModalTitle').innerHTML = `سجل حضور يوم ${l.day}<br><span style="font-size:1rem;color:var(--text-muted);">(${String(l.date).split('T')[0]})</span>`;
    $('attendanceModalTextContent').innerText = l.text.replace(/\*/g, '').replace(/--------------------------/g, '══════════════════════');
    $('attendanceModalPdfBtn').href = l.pdfUrl;
    show('attendanceDetailModal');
};
window.closeAttendanceDetailModal = () => hide('attendanceDetailModal');

// -------------------- ب) قسم الحضور عن طريق الفورما (سنة ← شهر ← يوم ← جدول + Excel) --------------------
function getDriveThumbUrl(photoId, size = 200) {
    return photoId ? `https://drive.google.com/thumbnail?id=${photoId}&sz=w${size}` : '';
}

window.handleFormThumbError = function(img, photoId, size) {
    if (!img.dataset.triedFallback && photoId) {
        img.dataset.triedFallback = '1';
        img.src = `https://lh3.googleusercontent.com/d/${photoId}=w${size}`;
        return;
    }
    img.style.display = 'none';
    if (img.nextElementSibling) img.nextElementSibling.classList.remove('hidden');
};

window.openSelfieLightbox = function(photoId, fullName, day, date, time) {
    if (!photoId) return;
    const img = $('selfieLightboxImg');
    img.style.display = 'block';
    delete img.dataset.triedFallback;
    img.onerror = function() {
        if (!this.dataset.triedFallback) {
            this.dataset.triedFallback = '1';
            this.src = `https://lh3.googleusercontent.com/d/${photoId}=w1000`;
        }
    };
    img.src = getDriveThumbUrl(photoId, 1000);
    $('selfieLightboxTitle').innerText = fullName;
    $('selfieLightboxSub').innerText = `${day} • ${date} • الساعة ${time}`;
    show('selfieLightboxModal');
};

window.closeSelfieLightbox = () => {
    hide('selfieLightboxModal');
    if ($('selfieLightboxImg')) $('selfieLightboxImg').src = '';
};

function buildFormAttendanceTree(records) {
    const tree = {};
    (records || []).forEach((rec, idx) => {
        const cleanDate = normDigits(rec.date || '').split('T')[0];
        const parts = cleanDate.split('-');
        const year = (parts.length === 3 && /^\d{4}$/.test(parts[0])) ? parts[0] : 'غير مصنف';
        const monthNum = (parts.length === 3) ? parseInt(parts[1], 10) : 0;
        const monthKey = monthNum >= 1 && monthNum <= 12 ? String(monthNum).padStart(2, '0') : '00';
        const dateKey = cleanDate || 'بدون تاريخ';

        const yObj = (tree[year] ||= { months: {}, total: 0 });
        const mObj = (yObj.months[monthKey] ||= { monthNum, days: {}, total: 0 });
        const dObj = (mObj.days[dateKey] ||= { date: dateKey, day: rec.day || '', records: [] });

        if (!dObj.day && rec.day) dObj.day = rec.day;
        dObj.records.push({ ...rec, date: dateKey, _order: idx });
        yObj.total++;
        mObj.total++;
    });

    // ترتيب الحاضرين داخل كل يوم من أول شخص سجل حسب زمن التسجيل (تصاعدي)
    Object.values(tree).forEach(yObj => {
        Object.values(yObj.months).forEach(mObj => {
            Object.values(mObj.days).forEach(dObj => {
                dObj.records.sort((a, b) => {
                    const ta = Number(a.timestampMs) || 0;
                    const tb = Number(b.timestampMs) || 0;
                    return ta !== tb ? ta - tb : a._order - b._order;
                });
            });
        });
    });

    return tree;
}

window.openFormAttendanceSection = async function(forceRefresh = false) {
    hide('attendanceCategoryContainer');
    hide('attendanceMonthsContainer');
    hide('attendanceDaysContainer');
    show('formAttendanceContainer');

    const refreshBtn = $('attendanceRefreshBtn');
    if (refreshBtn) {
        show('attendanceRefreshBtn');
        refreshBtn.onclick = () => window.openFormAttendanceSection(true);
    }

    $('attendanceScreenTitle').innerText = "الحضور عن طريق الفورما (السنوات)";
    $('attendanceBackBtn').onclick = window.renderAttendanceCategories;

    const c = $('formAttendanceContainer');
    if (!forceRefresh && window.formAttendanceRecords.length) {
        return window.renderFormAttendanceYears();
    }

    c.innerHTML = window.getNiceLoaderHtml("جاري جلب سجلات الحضور من الفورما...");
    try {
        const res = await fetch(`${FORM_ATTENDANCE_API_URL}?t=${Date.now()}`, { redirect: 'follow' });
        const data = await res.json();
        if (!data.success) throw new Error(data.error || "تعذر قراءة بيانات السجل");
        window.formAttendanceRecords = data.records || [];
        window.formAttendanceTree = buildFormAttendanceTree(window.formAttendanceRecords);
        window.renderFormAttendanceYears();
    } catch (err) {
        c.innerHTML = `<div class="panel-card saji-border p-15 text-center" style="color:var(--error);">⚠️ فشل جلب سجلات الفورما: ${err.message}<br><button class="panel-btn mini-btn mt-10" onclick="window.openFormAttendanceSection(true)">🔄 إعادة المحاولة</button></div>`;
    }
};

window.renderFormAttendanceYears = function() {
    $('attendanceScreenTitle').innerText = "الحضور عن طريق الفورما (السنوات)";
    $('attendanceBackBtn').onclick = window.renderAttendanceCategories;
    const c = $('formAttendanceContainer');
    const years = Object.keys(window.formAttendanceTree).sort((a, b) => a === 'غير مصنف' ? 1 : b === 'غير مصنف' ? -1 : Number(b) - Number(a));

    if (!years.length) {
        c.innerHTML = '<div class="panel-card saji-border p-15 text-center">لا توجد سجلات حضور مسجلة عن طريق الفورما حتى الآن.</div>';
        return;
    }

    c.innerHTML = `<div class="square-panel-grid">${years.map(yk => {
        const yObj = window.formAttendanceTree[yk];
        const monthsCnt = Object.keys(yObj.months).length;
        return `<button class="panel-card square-btn saji-hover-card" onclick="window.renderFormAttendanceMonths('${yk}')">
            <div class="card-icon">🗂️</div>
            <div class="card-text-container">
                <h3>${yk === 'غير مصنف' ? yk : 'سنة ' + yk}</h3>
                <p class="service-desc">${monthsCnt} أشهر | ${yObj.total} تسجيل حضور</p>
            </div>
        </button>`;
    }).join('')}</div>`;
};

window.renderFormAttendanceMonths = function(yearKey) {
    const yObj = window.formAttendanceTree[yearKey];
    if (!yObj) return window.renderFormAttendanceYears();

    $('attendanceScreenTitle').innerText = `حضور الفورما - سنة ${yearKey}`;
    $('attendanceBackBtn').onclick = window.renderFormAttendanceYears;
    const c = $('formAttendanceContainer');
    const monthKeys = Object.keys(yObj.months).sort((a, b) => Number(b) - Number(a));

    c.innerHTML = `<div class="square-panel-grid">${monthKeys.map(mk => {
        const mObj = yObj.months[mk];
        const daysCnt = Object.keys(mObj.days).length;
        const mName = mObj.monthNum >= 1 && mObj.monthNum <= 12 ? `شهر ${mObj.monthNum} (${ARABIC_MONTHS_MAP[mObj.monthNum - 1][0]})` : 'غير مصنف';
        return `<button class="panel-card square-btn saji-hover-card" onclick="window.renderFormAttendanceDays('${yearKey}', '${mk}')">
            <div class="card-icon">📁</div>
            <div class="card-text-container">
                <h3>${mName}</h3>
                <p class="service-desc">${daysCnt} أيام | ${mObj.total} تسجيل حضور</p>
            </div>
        </button>`;
    }).join('')}</div>`;
};

window.renderFormAttendanceDays = function(yearKey, monthKey) {
    const mObj = window.formAttendanceTree[yearKey]?.months?.[monthKey];
    if (!mObj) return window.renderFormAttendanceMonths(yearKey);

    const mLabel = mObj.monthNum >= 1 ? `شهر ${mObj.monthNum} - ${yearKey}` : yearKey;
    $('attendanceScreenTitle').innerText = `أيام حضور ${mLabel}`;
    $('attendanceBackBtn').onclick = () => window.renderFormAttendanceMonths(yearKey);

    const c = $('formAttendanceContainer');
    const dateKeys = Object.keys(mObj.days).sort((a, b) => b.localeCompare(a));

    c.innerHTML = `<div class="square-panel-grid">${dateKeys.map(dk => {
        const dObj = mObj.days[dk];
        return `<button class="panel-card square-btn saji-hover-card" onclick="window.renderFormAttendanceDayTable('${yearKey}', '${monthKey}', '${dk}')">
            <div class="card-icon">📅</div>
            <div class="card-text-container">
                <h3>${dObj.day || 'يوم العمل'} — ${dk}</h3>
                <p class="service-desc">عدد الحاضرين: ${dObj.records.length} عضو</p>
            </div>
        </button>`;
    }).join('')}</div>`;
};

window.renderFormAttendanceDayTable = function(yearKey, monthKey, dateKey) {
    const dObj = window.formAttendanceTree[yearKey]?.months?.[monthKey]?.days?.[dateKey];
    if (!dObj) return window.renderFormAttendanceDays(yearKey, monthKey);

    $('attendanceScreenTitle').innerText = `حضور يوم ${dObj.day} (${dateKey})`;
    $('attendanceBackBtn').onclick = () => window.renderFormAttendanceDays(yearKey, monthKey);

    const badgeStyle = type => {
        if (type === 'دوام') return 'background:rgba(16,185,129,0.16);color:#10b981;border:1px solid rgba(16,185,129,0.4);';
        if (type === 'تعويض') return 'background:rgba(0,180,216,0.16);color:#00B4D8;border:1px solid rgba(0,180,216,0.4);';
        return 'background:rgba(245,158,11,0.16);color:#f59e0b;border:1px solid rgba(245,158,11,0.4);';
    };

    const rowsHtml = dObj.records.map((r, i) => {
        const safeName = String(r.fullName || '').replace(/'/g, "\\'");
        const safeDay = String(r.day || '').replace(/'/g, "\\'");
        const safeDate = String(r.date || '').replace(/'/g, "\\'");
        const safeTime = String(r.time || '').replace(/'/g, "\\'");

        const photoCell = r.photoId
            ? `<div class="att-thumb-wrap" title="اضغط للتكبير" onclick="window.openSelfieLightbox('${r.photoId}','${safeName}','${safeDay}','${safeDate}','${safeTime}')">
                   <img src="${getDriveThumbUrl(r.photoId, 200)}" alt="${r.fullName}" class="att-thumb-img" loading="lazy" onerror="window.handleFormThumbError(this,'${r.photoId}',200)">
                   <span class="att-thumb-fallback hidden">👤</span>
               </div>`
            : `<span class="att-thumb-fallback">👤</span>`;

        return `<tr>
            <td style="font-weight:800;">${i + 1}</td>
            <td style="font-weight:800; text-align:right; white-space:nowrap;">${r.fullName}</td>
            <td style="direction:ltr; white-space:nowrap;">${r.date}</td>
            <td style="white-space:nowrap;">${r.day}</td>
            <td style="direction:ltr; font-weight:700; color:var(--gold); white-space:nowrap;">${r.time}</td>
            <td><span class="att-type-pill" style="${badgeStyle(r.attendanceType)}">${r.attendanceType}</span></td>
            <td>${photoCell}</td>
        </tr>`;
    }).join('');

    $('formAttendanceContainer').innerHTML = `
        <div class="panel-card saji-border p-15">
            <div class="att-day-toolbar">
                <div>
                    <h4 class="gold-text" style="margin:0; font-size:1.05rem;">📋 كشف حضور يوم ${dObj.day} (${dateKey})</h4>
                    <span style="font-size:0.8rem; color:var(--text-muted);">مرتّب من أول شخص سجل حسب وقت الحضور • العدد الكلي: <strong>${dObj.records.length}</strong></span>
                </div>
                <button type="button" class="pill-action-btn att-excel-btn" onclick="window.exportFormAttendanceDayExcel('${yearKey}','${monthKey}','${dateKey}')">
                    📊 تحميل سجل اليوم (Excel)
                </button>
            </div>
            <div class="att-table-scroll">
                <table class="modern-table att-records-table">
                    <thead>
                        <tr>
                            <th>ت</th>
                            <th style="text-align:right;">الاسم الثلاثي</th>
                            <th>التاريخ</th>
                            <th>اليوم</th>
                            <th>وقت التسجيل</th>
                            <th>نوع الدوام</th>
                            <th>الصورة</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>
        </div>`;
};

// تحميل بيانات اليوم كملف إكسل (بدون الصورة)
window.exportFormAttendanceDayExcel = function(yearKey, monthKey, dateKey) {
    const dObj = window.formAttendanceTree[yearKey]?.months?.[monthKey]?.days?.[dateKey];
    if (!dObj || !dObj.records.length) {
        return window.showNotification("⚠️ لا توجد بيانات لتصديرها في هذا اليوم!");
    }

    const headers = ['ت', 'الاسم الثلاثي', 'التاريخ', 'اليوم', 'وقت التسجيل', 'نوع الدوام'];
    const rows = dObj.records.map((r, i) => [i + 1, r.fullName, r.date, r.day, r.time, r.attendanceType]);
    const safeDay = String(dObj.day || 'يوم').replace(/\s+/g, '_');
    const fileName = `سجل_حضور_${safeDay}_${dateKey}.xlsx`;

    if (typeof XLSX !== 'undefined') {
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
        ws['!cols'] = [{ wch: 6 }, { wch: 28 }, { wch: 14 }, { wch: 12 }, { wch: 16 }, { wch: 14 }];
        ws['!views'] = [{ rightToLeft: true }];
        wb.Workbook = { Views: [{ RTL: true }] };
        XLSX.utils.book_append_sheet(wb, ws, 'سجل الحضور');
        XLSX.writeFile(wb, fileName);
        window.showNotification("تم تحميل ملف الإكسل بنجاح (بدون الصور) 📊✅");
        return;
    }

    // بديل احتياطي في حال عدم توفر الإنترنت لمكتبة SheetJS
    const csvLines = [headers, ...rows].map(row => row.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','));
    const blob = new Blob(['\uFEFF' + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName.replace('.xlsx', '.csv');
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.showNotification("تم تحميل سجل اليوم بنجاح 📊✅");
};

// ==================== 9. محرك مطابقة الأسماء وتحليل المشاركات ====================
window.lightNormalizeArabic = str => !str ? "" : String(str).trim()
    .replace(/^[\d\-\.\)\(\•\*\_–—]+/, '').replace(/\((.*?)\)/g, '').trim()
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ىئ]/g, 'ي').replace(/ؤ/g, 'و')
    .replace(/ابا\s+/g, 'ابو ').replace(/^ابا$/, 'ابو').replace(/عبد\s+/g, 'عبد').replace(/\s+/g, ' ').trim();

window.normalizeNameForMatching = function(str, keepTitles = false) {
    let s = window.lightNormalizeArabic(str);
    if (!keepTitles) {
        for (let p of ["السيد ","سيد ","الشيخ ","شيخ ","الاخ ","اخ ","القائد ","قائد ","الكشاف ","كشاف ","الجوال ","جوال ","الاستاذ ","استاذ ","الحاج ","حاج ","الملا ","ملا ","دكتور ","د. ","م. "]) {
            if (s.startsWith(p)) s = s.substring(p.length).trim();
        }
    }
    return s.replace(/ض/g, 'ظ').replace(/\s+/g, ' ').trim();
};

window.getEditDistance = (a, b) => {
    if (a === b) return 0; if (!a.length) return b.length; if (!b.length) return a.length;
    const m = Array.from({ length: b.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= a.length; j++) m[0][j] = j;
    for (let i = 1; i <= b.length; i++) for (let j = 1; j <= a.length; j++)
        m[i][j] = b[i - 1] === a[j - 1] ? m[i - 1][j - 1] : Math.min(m[i - 1][j - 1], m[i][j - 1], m[i - 1][j]) + 1;
    return m[b.length][a.length];
};

window.findIdentityGroup = function(rawName) {
    const li = window.lightNormalizeArabic(rawName), di = window.normalizeNameForMatching(rawName);
    if (!li) return null;
    for (let g of window.IDENTITY_GROUPS) {
        for (let a of g.aliases) {
            const la = window.lightNormalizeArabic(a), da = window.normalizeNameForMatching(a);
            if (li === la || di === da || (la.includes(' ') && li.split(' ').length >= 2 && (li.startsWith(la + ' ') || la.startsWith(li + ' ')))) return g;
        }
    }
    return null;
};

window.findOfficialMemberForGroup = function(group, keys) {
    if (!group || !keys?.length) return null;
    for (let off of keys) {
        const lo = window.lightNormalizeArabic(off), doff = window.normalizeNameForMatching(off);
        for (let a of group.aliases) {
            const la = window.lightNormalizeArabic(a), da = window.normalizeNameForMatching(a);
            if (lo === la || doff === da || lo.startsWith(la + ' ') || doff.startsWith(da + ' ') || la.startsWith(lo + ' ') || da.startsWith(doff + ' ')) return off;
        }
    }
    const cw = window.normalizeNameForMatching(group.canonical).split(' ').filter(Boolean);
    if (cw.length >= 2) return keys.find(o => { const ow = window.normalizeNameForMatching(o).split(' ').filter(Boolean); return ow.length >= 2 && ow[0] === cw[0] && ow[1] === cw[1]; }) || null;
    return null;
};

window.resolveParticipantEntity = function(rawName) {
    const cleanOrig = String(rawName || '').replace(/^[\d\-\.\)\(\•\*\_–—]+/, '').trim();
    if (!cleanOrig || cleanOrig.length < 3 || cleanOrig === "لا يوجد" || cleanOrig === "-") return null;
    const li = window.lightNormalizeArabic(cleanOrig), ni = window.normalizeNameForMatching(cleanOrig);
    if (!li || li.length < 3) return null;
    const keys = Object.keys(window.MEMBERS_DATABASE || {});
    const mkRes = (name, reason) => ({ isKader: true, name, rawWritten: cleanOrig, reason: cleanOrig !== name ? reason : null });

    for (let off of keys) if (cleanOrig === off || window.lightNormalizeArabic(off) === li) return mkRes(off, "توحيد الهمزات والكتابة (كادر)");
    const grp = window.findIdentityGroup(cleanOrig);
    if (grp) { const m = window.findOfficialMemberForGroup(grp, keys); if (m) return mkRes(m, `مطابقة كنية/مرادف للكادر (${cleanOrig} ⬅️ ${m})`); }
    const learned = window.SESSION_LEARNED_ALIASES[cleanOrig] || window.SESSION_LEARNED_ALIASES[ni];
    if (learned && keys.includes(learned)) return mkRes(learned, `تدقيق ذكي للكادر (${cleanOrig} ⬅️ ${learned})`);
    for (let off of keys) if (window.normalizeNameForMatching(off) === ni && ni.length >= 3) return mkRes(off, `مطابقة إملائية للكادر (${cleanOrig} ⬅️ ${off})`);

    if (li.startsWith("ابو ") && li.split(' ').length === 2) {
        const kid = li.split(' ')[1];
        if (kid?.length >= 3 && kid !== "الحسن") {
            const cands = keys.filter(off => {
                const row = window.MEMBERS_DATABASE[off]?.basic?.find(b => b.label && (b.label.includes("أبناء") || b.label.includes("ابناء")));
                return row?.val && window.lightNormalizeArabic(window.cleanChildrenNames(row.val)).split(/\s+و\s+|\s+/).includes(kid);
            });
            if (cands.length === 1) return mkRes(cands[0], `استنتاج الكنية من سجل أبناء الكادر (${cleanOrig} ⬅️ ${cands[0]})`);
        }
    }

    const iw = ni.split(' ').filter(Boolean);
    if (iw.length === 1 && iw[0].length >= 4) {
        const sm = keys.filter(o => window.normalizeNameForMatching(o).split(' ')[0] === iw[0]);
        if (sm.length === 1) return mkRes(sm[0], `مطابقة الاسم المفرد للكادر (${cleanOrig} ⬅️ ${sm[0]})`);
    } else if (iw.length >= 2) {
        let best = null, maxS = 0;
        for (let off of keys) {
            const ow = window.normalizeNameForMatching(off).split(' ').filter(Boolean);
            if (!ow.length || !(iw[0] === ow[0] || (iw[0].length >= 5 && ow[0].length >= 5 && window.getEditDistance(iw[0], ow[0]) <= 1))) continue;
            let score = 1;
            for (let i = 1; i < iw.length; i++) {
                if (iw[i].length < 3) continue;
                const a = iw[i].replace(/^ال(?=.{3})/, '');
                for (let j = 1; j < ow.length; j++) {
                    const b = ow[j].replace(/^ال(?=.{3})/, '');
                    if (ow[j] === iw[i] || a === b || (iw[i].length >= 4 && ow[j].startsWith(iw[i])) || (ow[j].length >= 4 && iw[i].startsWith(ow[j])) || (iw[i].length >= 4 && ow[j].length >= 4 && window.getEditDistance(iw[i], ow[j]) <= 1)) {
                        score += (i === 1 && j === 1) ? 2.5 : 2; break;
                    }
                }
            }
            if (score >= 2.5 && score > maxS) { maxS = score; best = off; }
        }
        if (best) return mkRes(best, `مطابقة ذكية لاسم الكادر (${cleanOrig} ⬅️ ${best})`);
    }
    return { isVolunteer: true, name: cleanOrig, norm: li, rawWritten: cleanOrig, reason: null };
};

window.analyzeParticipantsFromForms = function(formsList) {
    const kaderCounts = {}, volunteerGroups = {}, auditMap = {};
    Object.keys(window.MEMBERS_DATABASE || {}).forEach(k => { if (!window.isMemberInactive(k, window.MEMBERS_DATABASE[k])) kaderCounts[k] = 0; });

    formsList.forEach(item => {
        const form = item.form || item, seen = new Set();
        for (let key in form) {
            if (!/(اسماء|أسماء|مشاركين|المشاركين|الحضور|الكادر المشارك|الاعضاء|الأعضاء)/.test(key)) continue;
            const val = String(form[key] || '').trim();
            if (!val || val === "لا يوجد") continue;
            val.split(/[\r\n,،؛\/\|•]+|\s+-\s+|\s+–\s+|\s+و\s+(?=[أ-ي])/).forEach(p => {
                const c = p.replace(/^\d+[\-\.\)\s]+/, '').trim();
                if (!c || c.length < 3 || /^\d+$/.test(c)) return;
                const res = window.resolveParticipantEntity(c);
                if (!res) return;
                if (res.isKader) {
                    if (window.isMemberInactive(res.name, window.MEMBERS_DATABASE[res.name])) return;
                    if (res.reason && res.rawWritten !== res.name) {
                        const ck = `${res.rawWritten}==>:${res.name}`;
                        (auditMap[ck] ||= { from: res.rawWritten, to: res.name, reason: res.reason, category: "كادر", count: 0 }).count++;
                    }
                    if (!seen.has("K_" + res.name)) { seen.add("K_" + res.name); kaderCounts[res.name] = (kaderCounts[res.name] || 0) + 1; }
                } else if (res.isVolunteer && !window.isMemberInactive(res.name, null)) {
                    if (!seen.has("V_" + res.norm)) {
                        seen.add("V_" + res.norm);
                        (volunteerGroups[res.norm] ||= { displayName: res.name, count: 0 }).count++;
                    }
                }
            });
        }
    });
    return {
        kader: Object.entries(kaderCounts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ar')),
        volunteers: Object.values(volunteerGroups).sort((a, b) => b.count - a.count),
        auditChanges: Object.values(auditMap).sort((a, b) => b.count - a.count),
        totalForms: formsList.length
    };
};

window.getFormOrgOrTeamName = (form, type) => {
    for (let k in (form || {})) {
        if (/(مؤسسة|المؤسسة|فرقة|الفرقة|جهة|organization)/i.test(k) && !/(قائد|مدير|مسؤول)/i.test(k)) {
            const v = String(form[k] || '').trim();
            if (v && v !== "لا يوجد" && v !== "-") return v;
        }
    }
    return type === 'scouts' ? "فرقة غير محددة" : "مؤسسة غير محددة";
};

window.isCentralActivityForm = function(item, type) {
    const form = item?.form || item;
    if (!form) return false;
    const entityName = window.getFormOrgOrTeamName(form, type);
    const norm = window.lightNormalizeArabic(entityName);
    if (!norm) return false;
    return /(مركزي|مركزيه)/.test(norm);
};

window.analyzeInstitutionsData = formsList => {
    const counts = {};
    formsList.forEach(item => {
        const f = item.form || item;
        let name = "أخرى (غير محددة)";
        for (let k in f) if (/(مؤسسة|المؤسسة|جهة|فرقة)/i.test(k) && !/(قائد|مدير|مسؤول)/i.test(k) && String(f[k] || '').trim()) { name = String(f[k]).trim(); break; }
        counts[name] = (counts[name] || 0) + 1;
    });
    return counts;
};

window.analyzeTrendData = function(yearFilter) {
    const months = Object.keys(window.currentFormsGroups)
        .filter(k => k !== "غير مصنف" && (!yearFilter || k.endsWith(' - ' + yearFilter)))
        .sort((a, b) => {
            const [mA, yA] = a.replace('شهر ', '').split(' - ').map(Number);
            const [mB, yB] = b.replace('شهر ', '').split(' - ').map(Number);
            return yA !== yB ? yA - yB : mA - mB;
        });
    const insts = new Set(), byMonth = {};
    months.forEach(mk => {
        byMonth[mk] = window.analyzeInstitutionsData(window.currentFormsGroups[mk].map(x => x.form));
        Object.keys(byMonth[mk]).forEach(i => insts.add(i));
    });
    return {
        labels: months,
        datasets: Array.from(insts).map((inst, i) => ({
            label: inst, data: months.map(mk => byMonth[mk][inst] || 0),
            backgroundColor: CHART_COLORS[i % CHART_COLORS.length], borderColor: CHART_COLORS[i % CHART_COLORS.length],
            borderWidth: 1, borderRadius: 5, maxBarThickness: 32
        }))
    };
};

// ==================== 10. الأرشيف الهرمي للاستمارات والإحصائيات ====================
function extractFormDate(form, type, allowTimestampFallback = true) {
    const parseStr = s => {
        const ns = normDigits(s);
        if (!ns) return null;
        if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/i.test(ns)) {
            const dt = new Date(ns);
            if (!isNaN(dt.getTime())) {
                return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
            }
        }
        const ymd = ns.match(/(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})/);
        if (ymd) return `${ymd[1]}-${ymd[2].padStart(2, '0')}-${ymd[3].padStart(2, '0')}`;
        const dmy = ns.match(/(\d{1,2})[-/.](\d{1,2})[-/.](20\d{2})/);
        if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
        const py = parseMonthYearFromText(ns);
        return py ? `${py.year}-${String(py.month).padStart(2, '0')}-01` : null;
    };

    if (type === 'planning') {
        if (form.year && form.month) {
            const py = parseMonthYearFromText(`شهر ${form.month} ${form.year}`, +normDigits(form.year));
            if (py) return `${py.year}-${String(py.month).padStart(2, '0')}-01`;
        }
        if (allowTimestampFallback && form.timestamp) {
            return parseStr(String(form.timestamp)) || String(form.timestamp).split(' ')[0];
        }
    }

    // قراءة تاريخ الاستمارة من محتواها فقط (مع استبعاد الطابع الزمني وتاريخ الإرسال)
    for (let k in form) {
        if (/(التاريخ|تاريخ|date)/i.test(k) && !/(timestamp|طابع|زمن|إرسال|ارسال|تقديم)/i.test(k)) {
            const r = parseStr(String(form[k]));
            if (r) return r;
        }
    }

    // استخدام الطابع الزمني كخيار احتياطي فقط للأرشفة (وليس لاسم ملف التحميل)
    if (allowTimestampFallback) {
        for (let k in form) {
            if (/(timestamp|طابع|زمن)/i.test(k)) {
                const r = parseStr(String(form[k]));
                if (r) return r;
            }
        }
    }

    return "بدون تاريخ";
}

window.rebuildCurrentFormsGroups = function(type) {
    window.currentFormsGroups = {}; window._yearsFormsMap = {};
    (window.allFormsData[type] || []).forEach((form, i) => {
        const cleanDate = extractFormDate(form, type), p = cleanDate.split('-');
        const mk = (p.length >= 2 && p[0] !== "بدون") ? `شهر ${parseInt(p[1])} - ${p[0]}` : "غير مصنف";
        (window.currentFormsGroups[mk] ||= []).push({ form, cleanDate, originalIndex: i });
    });
    Object.keys(window.currentFormsGroups).forEach(mk => {
        const yk = (mk !== "غير مصنف" && mk.includes(' - ')) ? mk.split(' - ')[1].trim() : "غير مصنف";
        (window._yearsFormsMap[yk] ||= []).push(mk);
    });
};

function getFormsForStatsContext(scope, type, monthKey) {
    if (scope === 'yearly') return (window._yearsFormsMap[monthKey] || []).flatMap(mk => (window.currentFormsGroups[mk] || []).map(x => x.form));
    if (scope === 'monthly') return (window.currentFormsGroups[monthKey] || []).map(x => x.form);
    return window.allFormsData[type] || [];
}

window.syncAndRefreshStatsLive = async function(showToast = true) {
    const btn = $('liveSyncStatsBtn');
    if (btn) { btn.disabled = true; btn.innerHTML = '⏳ جاري التحديث...'; }
    await Promise.all([window.refreshMembersDatabaseSilently(), window.refreshFormsDataSilently()]);
    window._lastDataSignature = window.computeCurrentDataSignature();
    const ctx = window.currentStatsContext;
    if (ctx?.type) {
        window.rebuildCurrentFormsGroups(ctx.type);
        if (!$('formsStatsScreen')?.classList.contains('hidden')) window.renderFormsCharts(ctx.scope, ctx.type, ctx.monthKey);
    }
    if (btn) { btn.disabled = false; btn.innerHTML = '🔄 تحديث فوري للبيانات'; }
    if (showToast) window.showNotification("✅ تم تحديث سجل الأعضاء والاستمارات والإحصاءات بنجاح!");
};

window.openFormsStatsScreen = async function(scope, type, monthKey = null) {
    window.currentStatsContext = { scope, type, monthKey };
    ['formsMonthsScreen','formsListScreen'].forEach(hide);
    let scr = $('formsStatsScreen');
    if (!scr) {
        scr = document.createElement('div'); scr.id = 'formsStatsScreen'; scr.className = 'screen hidden';
        $('dashboardScreen').parentNode.insertBefore(scr, $('formsMonthsScreen').nextSibling);
    }
    const L = getStatsLabels(type);
    const title = L.isScouts
        ? `إحصائيات ${L.orgFullName} (${scope === 'yearly' ? 'سنة ' + monthKey : monthKey})`
        : (scope === 'yearly' ? `الإحصائية السنوية لسنة ${monthKey} (${L.shortOrg})` : `الإحصائية الشهرية - ${monthKey} (${L.shortOrg})`);

    scr.innerHTML = `
        <div class="view-header panel-card saji-border mb-20" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <h3 class="primary-title">${title}</h3>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <button class="panel-btn mini-btn" id="liveSyncStatsBtn" style="border-color:var(--saji-main);color:var(--gold);" onclick="window.syncAndRefreshStatsLive(true)">🔄 تحديث فوري للبيانات</button>
                <button class="panel-btn mini-btn" onclick="window.closeFormsStatsScreen('${scope}')">↩ العودة للفولدرات</button>
            </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px;width:100%;max-width:1050px;margin:0 auto;">
            <div class="panel-card saji-border p-15" style="width:100%;box-sizing:border-box;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:15px;border-bottom:1px solid rgba(0,180,216,0.2);padding-bottom:10px;">
                    <h4 class="gold-text" style="font-size:1.15rem;margin:0;">📊 نسبة الإنجاز ومجموع أنشطة ${L.entityPlural}</h4>
                    <button class="pill-action-btn" style="background:linear-gradient(135deg,var(--saji-main),var(--gold));color:#fff;border:none;padding:7px 16px;font-size:.85rem;border-radius:20px;" onclick="window.downloadInstitutionsStatsPDF()">📄 تحميل إحصائية ${L.entityPlural} (PDF)</button>
                </div>
                <div style="position:relative;min-height:360px;height:42vh;max-height:440px;width:100%;display:flex;justify-content:center;align-items:center;"><canvas id="formsDoughnutChart"></canvas></div>
            </div>
            ${scope === 'yearly' ? `<div class="panel-card saji-border p-15" style="width:100%;box-sizing:border-box;"><h4 class="text-center mb-15 gold-text" style="font-size:1.15rem;">📈 مقارنة أنشطة ${L.entityPlural} عبر أشهر سنة ${monthKey}</h4><div style="position:relative;min-height:380px;height:46vh;max-height:480px;width:100%;"><canvas id="formsTrendChart"></canvas></div></div>` : ''}
            <div class="panel-card saji-border p-15" style="width:100%;box-sizing:border-box;">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;border-bottom:1px solid rgba(0,180,216,0.2);padding-bottom:10px;">
                    <div><h4 class="gold-text" style="font-size:1.15rem;margin:0;">🛡️ تقييم المشاركات في الأنشطة (${L.kaderTitle})</h4><span style="font-size:.75rem;color:var(--text-muted);">🔒 معالجة ذكية محلية 100% داخل الموقع</span></div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button class="pill-action-btn" style="background:linear-gradient(135deg,var(--saji-main),var(--gold));color:#fff;border:none;padding:7px 14px;font-size:.82rem;border-radius:20px;" onclick="window.downloadKaderParticipationPDF()">📄 تحميل إحصائية الكادر (PDF)</button>
                        <button class="pill-action-btn" id="aiResolveNamesBtn" style="background:linear-gradient(135deg,#0077B6,#00B4D8);color:#fff;border:none;padding:7px 14px;font-size:.82rem;border-radius:20px;" onclick="window.runAiSmartNameResolution()">🤖 تدقيق كنيات وأسماء الكادر</button>
                        <button class="pill-action-btn" id="aiEvaluateParticipationBtn" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;padding:7px 14px;font-size:.82rem;border-radius:20px;" onclick="window.runAiParticipationReport()">✨ التحليل التفاعلي الشامل</button>
                    </div>
                </div>
                <div id="kaderStatusSummaryBar" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;"></div>
                <div id="aiParticipationInsightBox" class="hidden" style="margin-bottom:15px;padding:14px;border-radius:10px;background:rgba(0,180,216,0.08);border:1px solid var(--saji-main);font-size:.9rem;line-height:1.7;"></div>
                <div id="kaderChartWrap" style="position:relative;width:100%;min-height:350px;"><canvas id="kaderParticipationChart"></canvas></div>
            </div>
            <div class="panel-card saji-border p-15" style="width:100%;box-sizing:border-box;">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;border-bottom:1px solid rgba(0,180,216,0.2);padding-bottom:10px;">
                    <div>
                        <h4 class="gold-text" style="font-size:1.15rem;margin:0;">🏛️ مشاركات الكادر في الأنشطة المركزية فقط (${L.kaderTitle})</h4>
                        <span style="font-size:.75rem;color:var(--text-muted);">🎯 إحصائية مستقلة على مستوى الأنشطة المركزية فقط (دون دمج مشاركات ${L.entityPlural})</span>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button class="pill-action-btn" style="background:linear-gradient(135deg,#0077B6,#00B4D8);color:#fff;border:none;padding:7px 14px;font-size:.82rem;border-radius:20px;" onclick="window.downloadCentralKaderParticipationPDF()">📄 تحميل إحصائية الأنشطة المركزية (PDF)</button>
                    </div>
                </div>
                <div id="centralKaderStatusSummaryBar" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;"></div>
                <div id="centralKaderChartWrap" style="position:relative;width:100%;min-height:350px;"><canvas id="centralKaderParticipationChart"></canvas></div>
            </div>
            <div class="panel-card saji-border p-15" style="width:100%;box-sizing:border-box;">
                <h4 class="text-center mb-15 gold-text" style="font-size:1.1rem;">🌟 مشاركات المتطوعين والمساندين</h4>
                <div id="volunteersStatsGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;max-height:400px;overflow-y:auto;padding:4px;"></div>
            </div>
        </div>`;
    show('formsStatsScreen');
    window.renderFormsCharts(scope, type, monthKey);
    window.startAutoLiveStatsWatcher();
    window.syncAndRefreshStatsLive(false);
};

window.closeFormsStatsScreen = scope => switchScreen('formsStatsScreen', scope === 'yearly' ? 'formsMonthsScreen' : 'formsListScreen');

window.renderFormsCharts = function(scope, type, monthKey) {
    const isDark = !document.body.classList.contains('light-mode'), txtColor = isDark ? '#FFFFFF' : '#0B132B', gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
    const formsList = getFormsForStatsContext(scope, type, monthKey), counts = window.analyzeInstitutionsData(formsList);
    const total = Object.values(counts).reduce((a, b) => a + b, 0);

    window.overallFormsChartInstance?.destroy();
    if ($('formsDoughnutChart')) {
        window.overallFormsChartInstance = new Chart($('formsDoughnutChart').getContext('2d'), {
            type: 'doughnut',
            data: { labels: Object.keys(counts).map(n => `${n} (${counts[n]})`), datasets: [{ data: Object.values(counts), backgroundColor: CHART_COLORS, borderWidth: 2, borderColor: isDark ? '#1C2541' : '#FFFFFF' }] },
            options: { devicePixelRatio: 3, responsive: true, maintainAspectRatio: false, cutout: '64%', layout: { padding: 10 }, plugins: { legend: { position: 'bottom', rtl: true, labels: { font: { family: 'Segoe UI', size: 13, weight: 'bold' }, color: txtColor, padding: 15, boxWidth: 16 } }, centerText: { text: total + "\nنشاط", color: txtColor } } }
        });
    }
    if (scope === 'yearly' && $('formsTrendChart')) {
        window.formsTrendChartInstance?.destroy();
        window.formsTrendChartInstance = new Chart($('formsTrendChart').getContext('2d'), {
            type: 'bar', data: window.analyzeTrendData(monthKey),
            options: {
                devicePixelRatio: 3, responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', rtl: true, labels: { font: { family: 'Segoe UI', size: 12, weight: 'bold' }, color: txtColor, padding: 12, boxWidth: 14 } }, tooltip: { rtl: true, callbacks: { label: c => ` ${c.dataset.label}: ${c.parsed.y} نشاط` } } },
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1, color: txtColor, font: { weight: 'bold' } }, grid: { color: gridColor } }, x: { ticks: { color: txtColor, font: { family: 'Segoe UI', size: 12, weight: 'bold' } }, grid: { display: false } } }
            }
        });
    }
    window.renderParticipationVisuals(formsList, type);
};

window.renderParticipationVisuals = function(formsList, type) {
    const resolvedType = type || window.currentStatsContext?.type || 'tajammu';
    const isDark = !document.body.classList.contains('light-mode'), txtColor = isDark ? '#FFFFFF' : '#0B132B', gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
    const stats = window.lastParticipationStats = window.analyzeParticipantsFromForms(formsList);
    const activeCnt = stats.kader.filter(x => x[1] > 0).length, zeroCnt = stats.kader.length - activeCnt;

    if ($('kaderStatusSummaryBar')) $('kaderStatusSummaryBar').innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:14px;width:100%;font-size:.82rem;font-weight:bold;background:rgba(0,0,0,0.12);padding:8px 12px;border-radius:8px;border:1px solid rgba(0,180,216,0.15);"><span style="color:#10b981;">🟢 كادر مشارك: ${activeCnt}</span><span style="color:#f59e0b;">🟠 كادر (0 مشاركة): ${zeroCnt}</span><span style="color:var(--gold);">🔄 كنيات ومرادفات الكادر المدمجة: ${stats.auditChanges.length}</span></div>`;

    const wrap = $('kaderChartWrap');
    window.kaderParticipationChartInstance?.destroy();
    if (!stats.kader.length) { wrap.style.minHeight = "100px"; wrap.innerHTML = '<div class="text-center p-15" style="color:var(--text-muted);">لا توجد بيانات للكادر حالياً.</div>'; }
    else {
        wrap.style.height = Math.max(360, stats.kader.length * 32) + "px";
        wrap.innerHTML = '<canvas id="kaderParticipationChart"></canvas>';
        window.kaderParticipationChartInstance = new Chart($('kaderParticipationChart').getContext('2d'), {
            type: 'bar',
            data: {
                labels: stats.kader.map(([n, c]) => `${n} (${c} نشاط - ${stats.totalForms ? Math.round(c / stats.totalForms * 100) : 0}%)`),
                datasets: [{ label: 'عدد المشاركات', data: stats.kader.map(x => x[1]), backgroundColor: stats.kader.map(x => x[1] > 0 ? '#10b981' : 'rgba(245,158,11,0.45)'), borderColor: stats.kader.map(x => x[1] > 0 ? '#059669' : '#f59e0b'), borderWidth: 1.5, borderRadius: 6, barThickness: 18 }]
            },
            options: {
                devicePixelRatio: 3, indexAxis: 'y', responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { rtl: true, callbacks: { label: c => ` شارك في ${c.parsed.x} نشاط من أصل ${stats.totalForms} (${stats.totalForms ? Math.round(c.parsed.x / stats.totalForms * 100) : 0}%)` } } },
                scales: { x: { beginAtZero: true, max: stats.totalForms || undefined, ticks: { stepSize: 1, color: txtColor, font: { weight: 'bold' } }, grid: { color: gridColor } }, y: { ticks: { autoSkip: false, color: txtColor, font: { family: 'Segoe UI', size: 12, weight: 'bold' } }, grid: { display: false } } }
            }
        });
    }

    // إحصائية مشاركات الكادر على مستوى الأنشطة المركزية فقط (مستقلة تماماً عن بقية المؤسسات/الأفرقة)
    const centralFormsList = (formsList || []).filter(item => window.isCentralActivityForm(item, resolvedType));
    const centralStats = window.lastCentralParticipationStats = window.analyzeParticipantsFromForms(centralFormsList);
    const centralActiveCnt = centralStats.kader.filter(x => x[1] > 0).length;
    const centralZeroCnt = centralStats.kader.length - centralActiveCnt;

    if ($('centralKaderStatusSummaryBar')) {
        $('centralKaderStatusSummaryBar').innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:14px;width:100%;font-size:.82rem;font-weight:bold;background:rgba(0,180,216,0.08);padding:8px 12px;border-radius:8px;border:1px solid rgba(0,180,216,0.25);"><span style="color:#00B4D8;">🏛️ إجمالي الأنشطة المركزية: ${centralStats.totalForms}</span><span style="color:#10b981;">🟢 كادر مشارك: ${centralActiveCnt}</span><span style="color:#f59e0b;">🟠 كادر (0 مشاركة): ${centralZeroCnt}</span><span style="color:var(--gold);">🔄 كنيات ومرادفات مدمجة: ${centralStats.auditChanges.length}</span></div>`;
    }

    const centralWrap = $('centralKaderChartWrap');
    window.centralKaderParticipationChartInstance?.destroy();
    if (centralWrap) {
        if (!centralStats.totalForms) {
            centralWrap.style.height = "auto";
            centralWrap.style.minHeight = "90px";
            centralWrap.innerHTML = '<div class="text-center p-15" style="color:var(--text-muted);font-weight:bold;">لا توجد أنشطة مركزية مسجلة في هذه الفترة.</div>';
        } else if (!centralStats.kader.length) {
            centralWrap.style.height = "auto";
            centralWrap.style.minHeight = "90px";
            centralWrap.innerHTML = '<div class="text-center p-15" style="color:var(--text-muted);">لا توجد بيانات للكادر حالياً.</div>';
        } else {
            centralWrap.style.minHeight = "350px";
            centralWrap.style.height = Math.max(360, centralStats.kader.length * 32) + "px";
            centralWrap.innerHTML = '<canvas id="centralKaderParticipationChart"></canvas>';
            window.centralKaderParticipationChartInstance = new Chart($('centralKaderParticipationChart').getContext('2d'), {
                type: 'bar',
                data: {
                    labels: centralStats.kader.map(([n, c]) => `${n} (${c} نشاط - ${centralStats.totalForms ? Math.round(c / centralStats.totalForms * 100) : 0}%)`),
                    datasets: [{
                        label: 'مشاركات الأنشطة المركزية',
                        data: centralStats.kader.map(x => x[1]),
                        backgroundColor: centralStats.kader.map(x => x[1] > 0 ? '#00B4D8' : 'rgba(245,158,11,0.45)'),
                        borderColor: centralStats.kader.map(x => x[1] > 0 ? '#0077B6' : '#f59e0b'),
                        borderWidth: 1.5,
                        borderRadius: 6,
                        barThickness: 18
                    }]
                },
                options: {
                    devicePixelRatio: 3, indexAxis: 'y', responsive: true, maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: { rtl: true, callbacks: { label: c => ` شارك في ${c.parsed.x} نشاط مركزي من أصل ${centralStats.totalForms} (${centralStats.totalForms ? Math.round(c.parsed.x / centralStats.totalForms * 100) : 0}%)` } }
                    },
                    scales: {
                        x: { beginAtZero: true, max: centralStats.totalForms || undefined, ticks: { stepSize: 1, color: txtColor, font: { weight: 'bold' } }, grid: { color: gridColor } },
                        y: { ticks: { autoSkip: false, color: txtColor, font: { family: 'Segoe UI', size: 12, weight: 'bold' } }, grid: { display: false } }
                    }
                }
            });
        }
    }

    if ($('volunteersStatsGrid')) $('volunteersStatsGrid').innerHTML = !stats.volunteers.length
        ? '<div style="grid-column:1/-1;text-align:center;padding:15px;color:var(--text-muted);">لا توجد أسماء إضافية في هذا القسم.</div>'
        : stats.volunteers.map(v => `<div style="background:rgba(0,180,216,0.08);border:1px solid rgba(0,180,216,0.28);border-radius:8px;padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:6px;"><span style="font-size:.8rem;font-weight:bold;color:var(--text-main);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v.displayName}">${v.displayName}</span><span style="background:var(--saji-main);color:#fff;font-size:.72rem;font-weight:bold;padding:2px 8px;border-radius:12px;flex-shrink:0;">${v.count}</span></div>`).join('');
};

window.runAiSmartNameResolution = async function() {
    const box = $('aiParticipationInsightBox'), btn = $('aiResolveNamesBtn');
    if (!box) return;
    btn.disabled = true; show('aiParticipationInsightBox');
    box.innerHTML = '<div style="color:var(--gold);font-weight:bold;">🤖 جاري الفحص العميق لأسماء وكُنى الكادر ومطابقة السجل محلياً... ⏳</div>';
    await window.syncAndRefreshStatsLive(false);

    const { scope, type, monthKey } = window.currentStatsContext;
    const formsList = getFormsForStatsContext(scope, type, monthKey), keys = Object.keys(window.MEMBERS_DATABASE || {});
    window.analyzeParticipantsFromForms(formsList).volunteers.forEach(vol => {
        const vw = window.normalizeNameForMatching(vol.displayName).split(' ').filter(Boolean);
        if (vw.length < 2) return;
        const cands = keys.filter(off => {
            const ow = window.normalizeNameForMatching(off).split(' ').filter(Boolean);
            if (ow.length < 2 || !(vw[0] === ow[0] || (vw[0].length >= 4 && window.getEditDistance(vw[0], ow[0]) <= 1))) return false;
            return vw.slice(1).some(x => x.replace(/^ال/, '').length >= 3 && ow.slice(1).some(y => {
                const a = x.replace(/^ال/, ''), b = y.replace(/^ال/, '');
                return a === b || (a.length >= 4 && b.length >= 4 && window.getEditDistance(a, b) <= 1);
            }));
        });
        if (cands.length === 1) window.SESSION_LEARNED_ALIASES[vol.displayName] = cands[0];
    });

    window.renderParticipationVisuals(formsList, type);
    const changes = window.lastParticipationStats.auditChanges || [];
    btn.disabled = false;
    box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;border-bottom:1px dashed rgba(0,180,216,0.3);padding-bottom:6px;">
            <div><strong style="color:#10b981;">✅ اكتمل التدقيق الذكي لكُنى وأسماء الكادر فقط (${changes.length} حالة تصحيح ودمج)</strong><div style="font-size:.75rem;color:var(--text-muted);">🔒 تم التدقيق محلياً 100% داخل الموقع</div></div>
            <button onclick="document.getElementById('aiParticipationInsightBox').classList.add('hidden')" style="background:transparent;border:none;color:var(--error);cursor:pointer;font-weight:bold;">✕ إغلاق</button>
        </div>
        ${!changes.length ? '<div style="padding:10px;text-align:center;color:var(--text-muted);">جميع أسماء الكادر في الاستمارات مكتوبة بصيغتها الرسمية المباشرة.</div>'
        : `<div style="max-height:290px;overflow-y:auto;margin-top:8px;border:1px solid rgba(0,180,216,0.25);border-radius:8px;"><table class="modern-table" style="width:100%;font-size:.82rem;"><thead><tr><th>الاسم/الكنية في الاستمارة</th><th>عضو الكادر الرسمي</th><th>سبب التدقيق</th><th>التكرار</th></tr></thead><tbody>${changes.map(c => `<tr><td style="color:#f59e0b;font-weight:bold;">${c.from}</td><td style="color:#10b981;font-weight:bold;">⬅️ ${c.to}</td><td style="font-size:.77rem;color:var(--text-muted);">${c.reason}</td><td style="font-weight:bold;">${c.count}</td></tr>`).join('')}</tbody></table></div>`}`;
};

window.runAiParticipationReport = async function() {
    const box = $('aiParticipationInsightBox'), btn = $('aiEvaluateParticipationBtn');
    if (!box || !window.lastParticipationStats) return;
    btn.disabled = true; show('aiParticipationInsightBox');
    box.innerHTML = '<div style="color:var(--gold);font-weight:bold;">✨ جاري إجراء التحليل التفاعلي الشامل وإعداد المؤشرات التفصيلية محلياً... ⏳</div>';
    await window.syncAndRefreshStatsLive(false);

    const s = window.lastParticipationStats, total = s.totalForms || 0;
    const kader = s.kader.map(([name, count]) => ({ name, count, pct: total ? Math.round(count / total * 100) : 0 }));
    const active = kader.filter(k => k.count > 0), zero = kader.filter(k => k.count === 0).map(k => k.name);
    const rate = kader.length ? Math.round(active.length / kader.length * 100) : 0;
    const elite = active.filter(k => k.pct >= 50).map(k => `${k.name} (${k.count} - ${k.pct}%)`);
    const mid = active.filter(k => k.pct >= 20 && k.pct < 50).map(k => `${k.name} (${k.count} - ${k.pct}%)`);
    const low = active.filter(k => k.pct < 20).map(k => `${k.name} (${k.count} - ${k.pct}%)`);
    const kSum = kader.reduce((a, b) => a + b.count, 0), vSum = s.volunteers.reduce((a, b) => a + b.count, 0), allSum = kSum + vSum;
    const kShare = allSum ? Math.round(kSum / allSum * 100) : 0, prom = s.volunteers.filter(v => v.count >= 2).slice(0, 10);
    btn.disabled = false;

    box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;border-bottom:1px dashed rgba(0,180,216,0.3);padding-bottom:6px;">
            <div><strong style="color:var(--gold);font-size:1rem;">🤖 التقرير التحليلي الذكي لمشاركات الكادر والمتطوعين</strong><div style="font-size:.74rem;color:var(--text-muted);">🔒 تحليل خوارزمي محلي 100% داخل المتصفح</div></div>
            <button onclick="document.getElementById('aiParticipationInsightBox').classList.add('hidden')" style="background:transparent;border:none;color:var(--error);cursor:pointer;font-weight:bold;">✕ إغلاق</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;font-size:.87rem;">
            <div style="background:rgba(16,185,129,0.08);border-right:3px solid #10b981;padding:8px 12px;border-radius:6px;"><strong style="color:#10b981;">1. مؤشر التفاعل العام:</strong><br>إجمالي الأنشطة: <strong>(${total} نشاط)</strong> | نسبة التفاعل: <strong>${rate}%</strong> (${active.length} من ${kader.length}).<br>🏆 <strong>الأعلى حضوراً:</strong> ${active.slice(0,5).map(k => `<strong>${k.name}</strong> (${k.count} - ${k.pct}%)`).join('، ') || 'لا يوجد'}.</div>
            <div style="background:rgba(245,158,11,0.08);border-right:3px solid #f59e0b;padding:8px 12px;border-radius:6px;"><strong style="color:#f59e0b;">2. الكادر غير المشارك (0 نشاط):</strong><br>${zero.length ? `يوجد <strong>(${zero.length})</strong> لم تسجل لهم مشاركة: (${zero.join('، ')}) — يُوصى بمتابعتهم.` : '🌟 ممتاز! جميع أعضاء الكادر لديهم مشاركات مسجلة.'}</div>
            <div style="background:rgba(0,180,216,0.08);border-right:3px solid var(--saji-main);padding:8px 12px;border-radius:6px;"><strong style="color:var(--gold);">3. أبرز المتطوعين وتدقيق الكُنى:</strong><br>🌟 ${s.volunteers.slice(0,6).map(v => `<strong>${v.displayName}</strong> (${v.count})`).join('، ') || 'لا يوجد'}.<br>🔄 تم دمج <strong>(${s.auditChanges.length})</strong> صيغة وكنية للكادر.</div>
            <div style="background:rgba(139,92,246,0.08);border-right:3px solid #8b5cf6;padding:9px 12px;border-radius:6px;"><strong style="color:#a78bfa;">4. شرائح الالتزام الميداني:</strong><br>🥇 <strong>الذهبية (50%+) [${elite.length}]:</strong> ${elite.join(' ، ') || 'لا يوجد'}<br>🥈 <strong>الفضية (20%-49%) [${mid.length}]:</strong> ${mid.join(' ، ') || 'لا يوجد'}<br>🥉 <strong>البرونزية (&lt;20%) [${low.length}]:</strong> ${low.join(' ، ') || 'لا يوجد'}</div>
            <div style="background:rgba(14,165,233,0.08);border-right:3px solid #0ea5e9;padding:9px 12px;border-radius:6px;"><strong style="color:#38bdf8;">5. القوة التشغيلية:</strong> إجمالي الحضور ${allSum} (${kSum} كادر + ${vSum} متطوع) | متوسط النشاط: ${total ? (kSum/total).toFixed(1) : 0} كادر و ${total ? (vSum/total).toFixed(1) : 0} متطوع | التغطية: ${kShare}% كادر مقابل ${100-kShare}% متطوع | معدل العضو: ${kader.length ? (kSum/kader.length).toFixed(1) : 0} نشاط.</div>
            <div style="background:rgba(236,72,153,0.08);border-right:3px solid #ec4899;padding:9px 12px;border-radius:6px;"><strong style="color:#f472b6;">6. المتطوعون المرشحون للاستقطاب (مشاركتان فأكثر):</strong><br>${prom.length ? prom.map(pv => `<span style="display:inline-block;margin:3px;background:rgba(236,72,153,0.15);border:1px solid rgba(236,72,153,0.4);padding:2px 8px;border-radius:10px;font-weight:bold;">⭐ ${pv.displayName} (${pv.count})</span>`).join('') : 'معظم المتطوعين شاركوا لمرة واحدة.'}</div>
        </div>`;
};

function buildStatsPdfPage(subScope, bodyHtml, fileName) {
    const isDark = !document.body.classList.contains('light-mode'), ctx = window.currentStatsContext || {};
    const L = getStatsLabels(ctx.type);
    const pageBg = isDark ? '#0B132B' : '#F0F8FF', cardBg = isDark ? '#1C2541' : '#FFFFFF';
    const txt = isDark ? '#FFFFFF' : '#0B132B', gold = isDark ? '#CAF0F8' : '#0077B6', brd = '#00B4D8';
    const mainTitle = L.isScouts
        ? `إحصائيات ${L.orgFullName} (${ctx.scope === 'yearly' ? 'السنوية' : 'الشهرية'})`
        : `${ctx.scope === 'yearly' ? 'الإحصائية السنوية' : 'الإحصائية الشهرية'} لأنشطة ${L.orgFullName}`;

    const html = `<div class="pdf-print-page" style="width:210mm;height:294mm;max-height:294mm;background:${pageBg};color:${txt};padding:12mm;box-sizing:border-box;font-family:'Tajawal','Segoe UI',Arial,sans-serif;direction:rtl;position:relative;margin:0 auto;overflow:hidden;"><div style="position:absolute;inset:4mm;border:2.5px solid ${brd};border-radius:14px;pointer-events:none;z-index:1;"></div><div style="position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:space-between;"><div><div style="background:${cardBg};border:1.5px solid ${brd};border-radius:12px;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><div><div style="font-size:16px;font-weight:800;color:${gold};">${mainTitle}</div><div style="font-size:13.5px;opacity:.9;margin-top:4px;font-weight:bold;">${subScope}</div></div><img src="${L.logo}" style="width:56px;height:56px;border-radius:10px;border:1.5px solid ${brd};object-fit:cover;"></div>${bodyHtml(cardBg, gold, brd, L)}</div><div style="border-top:1px dashed ${brd};padding-top:8px;display:flex;justify-content:space-between;font-size:12px;font-weight:bold;color:${gold};"><span>بوابة الإدارة المركزية - ${L.orgFullName}</span><span>تاريخ التصدير: ${new Date().toISOString().split('T')[0]}</span></div></div></div>`;
    openFormPdfPreviewHtml(html, fileName);
}

window.downloadInstitutionsStatsPDF = function() {
    const dc = $('formsDoughnutChart'), tc = $('formsTrendChart'), ctx = window.currentStatsContext || {};
    if (!dc) return window.showNotification("⚠️ يرجى الانتظار حتى يكتمل رسم الإحصائية!");
    const L = getStatsLabels(ctx.type), isY = ctx.scope === 'yearly';
    const dImg = dc.toDataURL('image/png', 1), tImg = (isY && tc) ? tc.toDataURL('image/png', 1) : null;
    buildStatsPdfPage(
        `إحصائية ${L.entityPlural} - ${isY ? 'سنة ' : ''}${ctx.monthKey || ''}`,
        (cardBg, gold, brd) => tImg
            ? `<div style="background:${cardBg};border:1.5px solid ${brd};border-radius:14px;padding:14px;margin-bottom:14px;text-align:center;"><div style="color:${gold};font-size:15px;font-weight:bold;margin-bottom:8px;">📊 نسبة الإنجاز ومجموع الأنشطة لكل ${L.entitySingle}</div><img src="${dImg}" style="max-width:100%;max-height:92mm;object-fit:contain;display:block;margin:0 auto;"></div><div style="background:${cardBg};border:1.5px solid ${brd};border-radius:14px;padding:14px;text-align:center;"><div style="color:${gold};font-size:15px;font-weight:bold;margin-bottom:8px;">📈 مقارنة أنشطة ${L.entityPlural} عبر أشهر سنة ${ctx.monthKey}</div><img src="${tImg}" style="max-width:100%;max-height:92mm;object-fit:contain;display:block;margin:0 auto;"></div>`
            : `<div style="background:${cardBg};border:1.5px solid ${brd};border-radius:14px;padding:22px;margin-top:15px;text-align:center;"><div style="color:${gold};font-size:17px;font-weight:bold;margin-bottom:15px;">📊 نسبة الإنجاز ومجموع الأنشطة لكل ${L.entitySingle}</div><img src="${dImg}" style="max-width:100%;max-height:175mm;object-fit:contain;display:block;margin:0 auto;"></div>`,
        `إحصائية_${L.entityPlural}_${L.shortOrg}_${(ctx.monthKey || '').replace(/\s+/g, '_')}.pdf`
    );
};

window.downloadKaderParticipationPDF = function() {
    const kc = $('kaderParticipationChart'), ctx = window.currentStatsContext || {};
    if (!kc) return window.showNotification("⚠️ لا يوجد رسم بياني لمشاركات الكادر حالياً!");
    const L = getStatsLabels(ctx.type), isY = ctx.scope === 'yearly', kImg = kc.toDataURL('image/png', 1);
    buildStatsPdfPage(
        `إحصائية مشاركات ${L.kaderTitle} - ${isY ? 'سنة ' : ''}${ctx.monthKey || ''}`,
        (cardBg, _, brd) => `<div style="background:${cardBg};border:1.5px solid ${brd};border-radius:14px;padding:18px;text-align:center;"><img src="${kImg}" style="max-width:100%;max-height:205mm;object-fit:contain;display:block;margin:0 auto;"></div>`,
        `إحصائية_مشاركات_${L.shortOrg}_${(ctx.monthKey || '').replace(/\s+/g, '_')}.pdf`
    );
};

window.downloadCentralKaderParticipationPDF = function() {
    const kc = $('centralKaderParticipationChart'), ctx = window.currentStatsContext || {};
    if (!kc) return window.showNotification("⚠️ لا توجد أنشطة مركزية مسجلة في هذه الفترة لتصديرها!");
    const L = getStatsLabels(ctx.type), isY = ctx.scope === 'yearly', kImg = kc.toDataURL('image/png', 1);
    buildStatsPdfPage(
        `إحصائية مشاركات ${L.kaderTitle} في الأنشطة المركزية فقط - ${isY ? 'سنة ' : ''}${ctx.monthKey || ''}`,
        (cardBg, _, brd) => `<div style="background:${cardBg};border:1.5px solid ${brd};border-radius:14px;padding:18px;text-align:center;"><img src="${kImg}" style="max-width:100%;max-height:205mm;object-fit:contain;display:block;margin:0 auto;"></div>`,
        `إحصائية_الأنشطة_المركزية_${L.shortOrg}_${(ctx.monthKey || '').replace(/\s+/g, '_')}.pdf`
    );
};

window.navigateToFormsArchive = function() {
    switchScreen('adminScreen', 'formsCategoryScreen');
    if (window.isFormsFetching) return;
    window.isFormsFetching = true;
    fetch(`${FORMS_API_URL}?t=${Date.now()}`).then(r => r.json()).then(d => {
        window.isFormsFetching = false;
        if (!d.error) { window.allFormsData.tajammu = d.tajammu || []; window.allFormsData.scouts = d.scouts || []; }
    }).catch(() => { window.isFormsFetching = false; });
};

window.navigateToPlanningArchive = function() {
    switchScreen('adminScreen', 'formsMonthsScreen');
    $('formsMonthsTitle').innerText = "أشهر استمارات التخطيط";
    $('formsMonthsBackBtn').onclick = () => switchScreen('formsMonthsScreen', 'adminScreen');
    const c = $('formsMonthsContainer'); c.innerHTML = window.getNiceLoaderHtml("جاري جلب خطط البرامج...");
    fetch(`${PLANNING_API_URL}?t=${Date.now()}`).then(r => r.json()).then(d => {
        if (!d.error && d.planning?.length) { window.allFormsData.planning = d.planning; window.loadFormsFolders('planning'); }
        else c.innerHTML = '<div class="text-center p-15" style="grid-column:1/-1;color:var(--error);">لا توجد استمارات، تأكد من صلاحية الرابط</div>';
    }).catch(() => c.innerHTML = '<div class="text-center p-15" style="grid-column:1/-1;color:var(--error);">فشل الاتصال بجدول التخطيط! ⚠️</div>');
};

window.goBackToAdminFromForms = () => switchScreen('formsCategoryScreen', 'adminScreen');
window.goBackToFormsCategory = () => switchScreen('formsMonthsScreen', 'formsCategoryScreen');
window.goBackToFormsMonths = () => {
    if (window._currentArchiveType !== 'planning' && window._currentArchiveOrg) {
        window._currentArchiveOrg = '';
        return window.renderFormsCapsules(window._currentArchiveMonth, window._currentArchiveType);
    }
    switchScreen('formsListScreen', 'formsMonthsScreen');
    if (window._currentArchiveType !== 'planning' && window._currentArchiveYear) window.openYearMonthsFolders(window._currentArchiveYear, window._currentArchiveType);
};

window.loadFormsFolders = function(type) {
    Object.assign(window, { _currentArchiveType: type, _currentArchiveYear: '', _currentArchiveMonth: '', _currentArchiveOrg: '' });
    const c = $('formsMonthsContainer'); c.innerHTML = '';
    const forms = window.allFormsData[type];

    if (type === 'planning') {
        $('formsMonthsTitle').innerText = "أشهر استمارات التخطيط";
        $('formsMonthsBackBtn').onclick = () => switchScreen('formsMonthsScreen', 'adminScreen');
        if (!forms?.length) return c.innerHTML = '<div class="text-center p-15" style="grid-column:1/-1;">لا توجد استمارات مؤرشفة في هذا القسم حتى الآن.</div>';
        window.rebuildCurrentFormsGroups(type);
        Object.keys(window.currentFormsGroups).sort((a, b) => {
            if (a === "غير مصنف") return 1; if (b === "غير مصنف") return -1;
            const [mA, yA] = a.replace('شهر ', '').split(' - ').map(Number), [mB, yB] = b.replace('شهر ', '').split(' - ').map(Number);
            return yA !== yB ? yB - yA : mB - mA;
        }).forEach(mk => {
            const b = document.createElement('button'); b.className = 'panel-card square-btn saji-hover-card';
            b.innerHTML = `<div class="card-icon">📁</div><h3 style="direction:ltr;">${mk}</h3>`;
            b.onclick = () => window.renderFormsCapsules(mk, type); c.appendChild(b);
        });
        return;
    }

    hide('formsCategoryScreen'); hide('formsListScreen'); show('formsMonthsScreen');
    $('formsMonthsTitle').innerText = type === 'tajammu' ? "سنوات استمارات التجمع" : "سنوات استمارات جمعية كشافة الإمام الحسين (ع)";
    $('formsMonthsBackBtn').onclick = window.goBackToFormsCategory;

    if (!forms?.length) {
        c.innerHTML = window.getNiceLoaderHtml("جاري تحضير مجلدات السنوات...");
        return fetch(`${FORMS_API_URL}?t=${Date.now()}`).then(r => r.json()).then(d => {
            if (!d.error) {
                window.allFormsData.tajammu = d.tajammu || []; window.allFormsData.scouts = d.scouts || [];
                window.allFormsData[type]?.length ? window.loadFormsFolders(type) : c.innerHTML = '<div class="text-center p-15" style="grid-column:1/-1;">لا توجد استمارات مؤرشفة في هذا القسم حتى الآن.</div>';
            }
        }).catch(() => c.innerHTML = '<div class="text-center p-15" style="grid-column:1/-1;color:var(--error);">فشل الاتصال بقاعدة البيانات! ⚠️</div>');
    }

    window.rebuildCurrentFormsGroups(type);
    Object.keys(window._yearsFormsMap).sort((a, b) => a === "غير مصنف" ? 1 : b === "غير مصنف" ? -1 : parseInt(b) - parseInt(a)).forEach(yk => {
        const ms = window._yearsFormsMap[yk] || [], total = ms.reduce((a, mk) => a + (window.currentFormsGroups[mk]?.length || 0), 0);
        const b = document.createElement('button'); b.className = 'panel-card square-btn saji-hover-card';
        b.innerHTML = `<div class="card-icon">🗂️</div><div class="card-text-container"><h3>${yk === "غير مصنف" ? yk : "سنة " + yk}</h3><p class="service-desc">${ms.length} أشهر | ${total} استمارة</p></div>`;
        b.onclick = () => window.openYearMonthsFolders(yk, type); c.appendChild(b);
    });
};

window.openYearMonthsFolders = function(yk, type) {
    Object.assign(window, { _currentArchiveType: type, _currentArchiveYear: yk, _currentArchiveMonth: '', _currentArchiveOrg: '' });
    switchScreen('formsListScreen', 'formsMonthsScreen');
    const L = getStatsLabels(type);
    $('formsMonthsTitle').innerText = `أشهر ${yk === "غير مصنف" ? yk : "سنة " + yk} (${L.shortOrg})`;
    $('formsMonthsBackBtn').onclick = () => window.loadFormsFolders(type);
    const c = $('formsMonthsContainer');
    const statsBtnTxt = L.isScouts ? `📊 إحصائيات جمعية كشافة الإمام الحسين (ع) - سنة ${yk}` : `📊 الإحصائية السنوية لسنة ${yk} وتقييم المشاركات`;
    c.innerHTML = yk !== "غير مصنف" ? `<div style="grid-column:1/-1;text-align:center;margin-bottom:15px;"><button class="pill-action-btn" style="background:linear-gradient(135deg,var(--saji-main),var(--gold));color:#fff;padding:10px 25px;border:none;" onclick="window.openFormsStatsScreen('yearly','${type}','${yk}')">${statsBtnTxt}</button></div>` : '';
    (window._yearsFormsMap[yk] || []).slice().sort((a, b) => a === "غير مصنف" ? 1 : b === "غير مصنف" ? -1 : parseInt(b.replace('شهر ', '')) - parseInt(a.replace('شهر ', ''))).forEach(mk => {
        const b = document.createElement('button'); b.className = 'panel-card square-btn saji-hover-card';
        b.innerHTML = `<div class="card-icon">📁</div><div class="card-text-container"><h3 style="direction:ltr;">${mk}</h3><p class="service-desc">${(window.currentFormsGroups[mk] || []).length} استمارة نشاط</p></div>`;
        b.onclick = () => window.renderFormsCapsules(mk, type); c.appendChild(b);
    });
};

window.renderFormsCapsules = function(mk, type) {
    Object.assign(window, { _currentArchiveType: type, _currentArchiveMonth: mk, _currentArchiveOrg: '' });
    switchScreen('formsMonthsScreen', 'formsListScreen');
    $('monthActionContainer').innerHTML = '';
    const c = $('formsCapsulesContainer'), data = window.currentFormsGroups[mk] || []; c.className = "mt-10";

    if (type === 'planning') {
        $('formsListTitle').innerText = "تفاصيل الشهر";
        const caps = data.map(x => `<button class="panel-btn saji-hover-card" style="border-radius:50px;padding:8px 10px;display:flex;flex-direction:column;align-items:center;" onclick="window.openFormTextModal('planning',${x.originalIndex},'${x.cleanDate}')"><strong style="font-size:.9rem;">خطة برامج</strong><span style="font-size:.85rem;color:var(--gold);margin-top:5px;font-weight:bold;">${x.cleanDate}</span></button>`).join('');
        return c.innerHTML = `<div class="open-folder-container"><div class="open-folder-header"><div class="folder-tab">📂 أنشطة ${mk}</div></div><div class="open-folder-body"><div style="text-align:center;margin-bottom:20px;"><button class="pill-action-btn" style="background:linear-gradient(135deg,var(--saji-main),var(--gold));color:#fff;padding:10px 25px;border:none;min-width:250px;" onclick="window.generateMonthFormsPDF('${mk}','planning')">📄 تحميل أرشيف الشهر بالكامل</button></div><div class="names-square-grid" style="margin:0;padding:0;width:100%;">${caps}</div></div></div>`;
    }

    const L = getStatsLabels(type);
    $('formsListTitle').innerText = `${L.entityPlural} ${mk}`;
    const orgs = {};
    data.forEach(x => (orgs[window.getFormOrgOrTeamName(x.form, type)] ||= []).push(x));
    const mStatsTxt = L.isScouts ? `📊 إحصائيات جمعية كشافة الإمام الحسين (ع) - ${mk}` : '📊 إحصائيات هذا الشهر وتقييم المشاركات';
    c.innerHTML = `<div class="open-folder-container"><div class="open-folder-header"><div class="folder-tab">📂 فايلات ${mk}</div></div><div class="open-folder-body"><div class="text-center mb-15 mt-10"><button class="pill-action-btn" style="background:linear-gradient(135deg,var(--saji-main),#1C2541);color:#fff;padding:8px 20px;border:none;" onclick="window.openFormsStatsScreen('monthly','${type}','${mk}')">${mStatsTxt}</button></div><div style="text-align:center;margin-bottom:22px;"><button class="pill-action-btn" style="background:linear-gradient(135deg,var(--saji-main),var(--gold));color:#fff;padding:10px 25px;border:none;min-width:260px;" onclick="window.generateMonthFormsPDF('${mk}','${type}')">📄 تحميل جميع استمارات ${L.entityPlural}</button></div><div class="square-panel-grid" id="monthOrgsFoldersGrid" style="margin:0;padding:0;width:100%;"></div></div></div>`;

    Object.keys(orgs).sort((a, b) => orgs[b].length - orgs[a].length).forEach(org => {
        const b = document.createElement('button'); b.className = 'panel-card square-btn saji-hover-card';
        b.innerHTML = `<div class="card-icon">📁</div><div class="card-text-container"><h3>${org}</h3><p class="service-desc">${orgs[org].length} استمارة موثقة</p></div>`;
        b.onclick = () => window.openOrgFormsFolder(mk, type, org);
        $('monthOrgsFoldersGrid').appendChild(b);
    });
};

window.openOrgFormsFolder = function(mk, type, org) {
    Object.assign(window, { _currentArchiveType: type, _currentArchiveMonth: mk, _currentArchiveOrg: org });
    const L = getStatsLabels(type);
    $('formsListTitle').innerText = org;
    const list = (window.currentFormsGroups[mk] || []).filter(x => window.getFormOrgOrTeamName(x.form, type) === org);
    $('formsCapsulesContainer').innerHTML = `<div class="open-folder-container"><div class="open-folder-header"><div class="folder-tab">📂 ${org} (${mk})</div></div><div class="open-folder-body"><div style="text-align:center;margin-bottom:20px;" id="orgOnlyDownloadWrap"></div><div class="names-square-grid" id="orgCapsulesGrid" style="margin:0;padding:0;width:100%;"></div></div></div>`;
    const dl = document.createElement('button'); dl.className = 'pill-action-btn';
    dl.style.cssText = 'background:linear-gradient(135deg,var(--saji-main),var(--gold));color:#fff;padding:10px 25px;border:none;min-width:260px;';
    dl.innerHTML = `📄 تحميل جميع استمارات ${L.entityDefSingle} فقط (${list.length})`;
    dl.onclick = () => window.generateOrgMonthFormsPDF(mk, type, org);
    $('orgOnlyDownloadWrap').appendChild(dl);
    list.forEach(x => {
        const b = document.createElement('button'); b.className = 'panel-btn saji-hover-card';
        b.style.cssText = 'border-radius:50px;padding:8px 10px;display:flex;flex-direction:column;align-items:center;';
        b.innerHTML = `<strong style="font-size:.9rem;">استمارة نشاط</strong><span style="font-size:.85rem;color:var(--gold);margin-top:5px;font-weight:bold;">${x.cleanDate}</span>`;
        b.onclick = () => window.openFormTextModal(type, x.originalIndex, x.cleanDate);
        $('orgCapsulesGrid').appendChild(b);
    });
};

window.openFormTextModal = function(type, index, dateVal) {
    window.currentFormView = { type, index };
    const f = window.allFormsData[type][index];
    $('formModalTitle').innerHTML = `معاينة رقمية<br><span style="font-size:.9rem;color:var(--text-muted);">(${dateVal})</span>`;
    let html = "";
    if (type === 'planning') {
        html = `<div style="margin-bottom:8px;border-bottom:1px solid rgba(0,180,216,0.2);padding-bottom:5px;"><strong style="color:var(--gold);">المؤسسة:</strong> ${f.institution}<br><strong style="color:var(--gold);">شهر:</strong> ${f.month} | <strong style="color:var(--gold);">سنة:</strong> ${f.year}</div>` +
            (f.programs?.length ? f.programs.map((p, i) => `<div style="margin-top:15px;background:rgba(0,0,0,0.1);padding:10px;border-radius:8px;border:1px solid var(--saji-main);"><strong style="color:var(--gold);font-size:1.1rem;">برنامج ${i+1}: ${p.name}</strong><div style="font-size:.9rem;margin-top:5px;">نوعه: ${p.type} | تكلفته: ${p.cost}</div><div style="font-size:.9rem;">المستهدفين: ${p.targets} | المشاركين: ${p.participants}</div><div style="font-size:.9rem;border-top:1px dashed #ccc;padding-top:5px;margin-top:5px;">المكان: ${p.location} | التاريخ: ${p.date}</div></div>`).join('') : '<div class="text-center">لا توجد برامج مضافة</div>');
    } else {
        for (let k in f) {
            if (/(url|رابط|صورة|ملف|publisher|increment|edit|doc|pdf|Timestamp|طابع زمني)/i.test(k)) continue;
            const rawV = String(f[k] ?? '').trim();
            const v = (!rawV || rawV === "لا يوجد" || rawV === "لايوجد") ? "" : rawV.replace(/\n/g, '<br>');
            html += `<div style="margin-bottom:8px;border-bottom:1px solid rgba(0,180,216,0.2);padding-bottom:5px;"><strong style="color:var(--gold);">${k}:</strong> <div style="direction:rtl;display:inline;line-height:1.6;">${v}</div></div>`;
        }
    }
    $('formModalTextContent').innerHTML = html; show('formTextModal');
};
window.closeFormTextModal = () => hide('formTextModal');
window.closeFormPdfModal = () => hide('formPdfModal');

// ==================== 11. قوالب PDF وتصديرها والنسخ ====================
window.buildPlanningFormPageHtml = function(form) {
    const tc = '#0B132B', progs = form.programs || [];
    if (!progs.length) return '';
    let pages = '';
    for (let i = 0; i < progs.length; i += 4) {
        const chunk = progs.slice(i, i + 4), isFirst = i === 0, isLast = i + 4 >= progs.length;
        const head = isFirst
            ? `<table style="width:100%;border:none;margin-bottom:10px;border-bottom:2px solid ${tc};padding-bottom:8px;"><tr><td style="width:35%;font-weight:bold;line-height:1.4;"><div style="font-size:15px;">تجمع شباب الشريعة</div><div style="font-size:13px;">مديرية البصرة</div><div style="font-size:13px;">قسم التخطيط والبرامج</div></td><td style="width:30%;text-align:center;"><img src="${LOGO_TAJAMMU}" style="height:65px;border-radius:6px;border:1.5px solid ${tc};padding:2px;"></td><td style="width:35%;text-align:left;"><div style="font-size:14px;font-weight:bold;color:${tc};">${form.institution}</div><div style="font-size:12px;font-weight:bold;color:#444;">شهر ${form.month} &nbsp; سنة ${form.year}</div></td></tr></table>`
            : `<div style="color:${tc};font-weight:bold;border-bottom:1px solid #ccc;padding-bottom:5px;margin-bottom:15px;font-size:12px;">تابع خطط وبرامج: ${form.institution} - شهر ${form.month} / سنة ${form.year}</div>`;
        const body = chunk.map((p, idx) => `<div style="margin-bottom:8px;border:1.5px solid ${tc};border-radius:6px;overflow:hidden;background:#fff;"><div style="background:${tc};color:#fff;padding:4px 10px;font-size:12px;font-weight:bold;">برنامج ${i + idx + 1}: ${p.name}</div><div style="padding:4px 8px;"><table style="width:100%;border-collapse:collapse;text-align:center;font-size:11px;margin-bottom:4px;"><tr><th style="border:1px solid #ddd;padding:4px;background:#f0f8ff;color:${tc};width:13%;">النوع</th><th style="border:1px solid #ddd;padding:4px;background:#f0f8ff;color:${tc};width:13%;">التكلفة</th><th style="border:1px solid #ddd;padding:4px;background:#f0f8ff;color:${tc};width:48%;">الفقرات</th><th style="border:1px solid #ddd;padding:4px;background:#f0f8ff;color:${tc};width:13%;">المستهدفين</th><th style="border:1px solid #ddd;padding:4px;background:#f0f8ff;color:${tc};width:13%;">المشاركين</th></tr><tr><td style="border:1px solid #ddd;padding:4px;font-weight:600;">${p.type}</td><td style="border:1px solid #ddd;padding:4px;font-weight:600;">${p.cost}</td><td style="border:1px solid #ddd;padding:4px;text-align:right;">${p.items}</td><td style="border:1px solid #ddd;padding:4px;font-weight:600;">${p.targets}</td><td style="border:1px solid #ddd;padding:4px;font-weight:600;">${p.participants}</td></tr></table><div style="font-size:11px;margin-bottom:4px;padding:4px;background:#fafafa;border:1px solid #eee;border-radius:4px;"><strong style="color:${tc};">تفاصيل البرنامج:</strong> ${p.details}</div><div style="display:flex;justify-content:space-between;font-size:11px;background:#f5f5f5;padding:4px 6px;border-radius:4px;border:1px solid #eee;"><div><strong style="color:${tc};">📅 التاريخ:</strong> ${p.date}</div><div><strong style="color:${tc};">📍 المكان:</strong> ${p.location}</div></div></div></div>`).join('');
        const foot = isLast ? `<div style="position:absolute;bottom:12mm;left:12mm;right:12mm;border-top:1.5px dashed ${tc};padding-top:8px;display:flex;justify-content:space-between;font-size:13px;font-weight:bold;text-align:center;z-index:2;"><div style="width:45%;"><div>مدير المؤسسة</div><div style="margin-top:20px;color:${tc};font-size:14px;">${form.director}</div></div><div style="width:45%;"><div>مدير قسم التخطيط والبرامج</div><div style="margin-top:20px;color:${tc};font-size:14px;">وليد خالد الحيدري</div></div></div>` : '';
        pages += `<div class="pdf-print-page" style="width:210mm;height:294mm;max-height:294mm;box-sizing:border-box;font-family:Arial,sans-serif;direction:rtl;margin:0 auto;color:#333;background:#fff;position:relative;padding:12mm;overflow:hidden;"><div style="position:absolute;inset:4mm;border:3px solid ${tc};border-radius:12px;pointer-events:none;"></div><div style="position:absolute;inset:5.5mm;border:1px solid ${tc};border-radius:9px;pointer-events:none;"></div><div style="position:relative;z-index:2;">${head}${body}</div>${foot}</div>`;
    }
    return pages;
};

window.buildFormPageHtml = function(form, type) {
    if (type === 'planning') return window.buildPlanningFormPageHtml(form);
    const isT = type === 'tajammu', tc = isT ? '#0B132B' : '#0077B6', logo = isT ? LOGO_TAJAMMU : LOGO_SCOUTS;
    const headTxt = isT ? '<div style="font-size:16px;font-weight:bold;">تجمع شباب الشريعة</div><div style="font-size:14px;">مديرية البصرة</div>' : '<div style="font-size:15px;font-weight:bold;">جمعية كشافة الامام الحسين (ع)</div><div style="font-size:13px;">مفوضية البصرة</div>';
    let items = '';
    for (let k in form) {
        if (/(url|رابط|صورة|ملف|publisher|increment|edit|doc|pdf|Timestamp|طابع زمني)/i.test(k)) continue;
        const rawV = String(form[k] ?? '').trim();
        let val = (!rawV || rawV === "لا يوجد" || rawV === "لايوجد") ? "" : rawV;
        const full = /(اسماء|أسماء)/.test(k);
        let fs = "13px", lh = "1.8", pd = "10px 15px";
        if (full) {
            const arr = val.split(/[\r\n,،]+/).map(n => n.trim()).filter(Boolean);
            if (arr.length > 70) { fs = "9.5px"; lh = "1.4"; pd = "6px 10px"; }
            else if (arr.length > 40) { fs = "10.5px"; lh = "1.5"; pd = "8px 12px"; }
            else if (arr.length > 20) { fs = "12px"; lh = "1.6"; pd = "8px 12px"; }
            if (arr.length) val = arr.map(n => `<span style="display:inline-block;white-space:nowrap;margin-left:12px;">${n}</span>`).join('');
        } else val = val.replace(/\n/g, '<br>');
        items += `<div style="width:${full ? '100%' : 'calc(50% - 7.5px)'};display:flex;border:1.5px solid ${tc};border-radius:8px;overflow:hidden;box-sizing:border-box;background:#fff;margin-bottom:12px;"><div style="width:${full ? '20%' : '35%'};background:${tc};color:#fff;padding:${pd};font-weight:bold;font-size:${fs};display:flex;align-items:center;box-sizing:border-box;">${k}</div><div style="width:${full ? '80%' : '65%'};padding:${pd};font-size:${fs};color:#222;font-weight:bold;line-height:${lh};display:flex;align-items:center;flex-wrap:wrap;box-sizing:border-box;">${val}</div></div>`;
    }
    return `<div class="pdf-print-page" style="width:210mm;height:294mm;max-height:294mm;background:#fff;padding:15mm 15mm 35mm;box-sizing:border-box;font-family:Arial,sans-serif;direction:rtl;position:relative;margin:0 auto;color:#333;overflow:hidden;"><div style="position:absolute;inset:5mm;border:3px solid ${tc};border-radius:15px;pointer-events:none;"></div><div style="position:absolute;inset:7mm;border:1px solid ${tc};border-radius:10px;pointer-events:none;"></div><div style="position:relative;z-index:2;"><table style="width:100%;border:none;margin-bottom:20px;border-bottom:2px solid ${tc};padding-bottom:15px;"><tr><td style="width:33%;text-align:right;">${headTxt}</td><td style="width:34%;text-align:center;"><div style="display:inline-block;border:2px solid ${tc};border-radius:25px;padding:6px 18px;color:${tc};font-weight:bold;font-size:17px;">${isT ? 'استمارة نشاطات التجمع' : 'استمارة نشاطات الكشافة'}</div></td><td style="width:33%;text-align:left;"><img src="${logo}" style="height:70px;border-radius:8px;border:1px solid #eee;"></td></tr></table><div style="display:flex;flex-wrap:wrap;gap:12px;">${items}</div></div><div style="position:absolute;bottom:12mm;left:15mm;right:15mm;border-top:1px solid #ccc;padding-top:12px;font-weight:bold;text-align:center;display:flex;justify-content:space-between;z-index:2;"><div style="width:33%;font-size:14px;">علي العواجي<br><span style="font-size:12px;font-weight:normal;color:#666;">مسؤول لجنة المتابعة</span></div><div style="width:33%;font-size:14px;">محمد بشير<br><span style="font-size:12px;font-weight:normal;color:#666;">مدير قسم الموارد البشرية</span></div><div style="width:33%;font-size:14px;">حسن فاضل<br><span style="font-size:12px;font-weight:normal;color:#666;">مدير قسم الاعلام</span></div></div></div>`;
};

function openFormPdfPreviewHtml(html, filename) {
    const area = $('formPdfContentArea');
    if (area) { area.innerHTML = `<div id="printableFormArea" style="background:transparent;direction:ltr;margin:0 auto;width:210mm;">${html}</div>`; area.scrollTop = 0; }
    show('formPdfModal'); window.currentPdfFileName = filename;
}

function sanitizePdfFileName(name) {
    return String(name || '')
        .replace(/[\\/:*?"<>|]+/g, '-')
        .replace(/\s+/g, ' ')
        .trim();
}

window.generateFormPDF = () => {
    window.closeFormTextModal();
    const { type, index } = window.currentFormView;
    const form = window.allFormsData[type]?.[index];
    if (!form) return;

    let fileName;
    if (type === 'tajammu' || type === 'scouts') {
        const entityName = window.getFormOrgOrTeamName(form, type);
        const contentDate = extractFormDate(form, type, false);
        fileName = `${sanitizePdfFileName(`استمارة ${entityName} ${contentDate}`)}.pdf`;
    } else {
        const inst = form.institution || 'خطة برامج';
        const period = [form.month, form.year].filter(Boolean).join(' ');
        fileName = `${sanitizePdfFileName(`استمارة ${inst} ${period || Date.now()}`)}.pdf`;
    }

    openFormPdfPreviewHtml(window.buildFormPageHtml(form, type), fileName);
};

window.generateMonthFormsPDF = (mk, type) => {
    const list = window.currentFormsGroups[mk];
    if (!list?.length) return window.showNotification("⚠️ لا توجد استمارات في هذا الشهر لتحميلها!");
    const tName = type === 'tajammu' ? 'التجمع' : type === 'scouts' ? 'الكشافة' : 'التخطيط';
    openFormPdfPreviewHtml(list.map(x => window.buildFormPageHtml(x.form || x, type)).join(''), `أرشيف_${mk.replace(/\s+/g, '_')}_${tName}_${Date.now()}.pdf`);
};

window.generateOrgMonthFormsPDF = (mk, type, org) => {
    const L = getStatsLabels(type);
    const list = (window.currentFormsGroups[mk] || []).filter(x => window.getFormOrgOrTeamName(x.form, type) === org);
    if (!list.length) return window.showNotification(`⚠️ لا توجد استمارات لهذه ${L.entitySingle} في هذا الشهر!`);
    openFormPdfPreviewHtml(list.map(x => window.buildFormPageHtml(x.form || x, type)).join(''), `استمارات_${org.replace(/\s+/g, '_')}_${mk.replace(/\s+/g, '_')}.pdf`);
};

function exportPdfPages(areaId, scrollId, pageSel, filename, onClose) {
    const el = $(areaId); if (!el) return;
    clearSilentDownloadIframes();
    if ($(scrollId)) $(scrollId).scrollTop = 0;
    const opt = {
        margin: 0, filename, image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 3, useCORS: true, scrollY: 0, scrollX: 0, logging: false, ignoreElements: node => node.tagName === 'IFRAME' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    window.showProgressBar("جاري التحميل...");
    setTimeout(async () => {
        try {
            const pages = el.querySelectorAll(pageSel);
            if (pages.length) {
                let w = html2pdf().set(opt).from(pages[0]).toPdf();
                window.updateProgressBar(Math.round(100 / pages.length));
                for (let i = 1; i < pages.length; i++) {
                    w = w.get('pdf').then(pdf => { pdf.addPage(); window.updateProgressBar(Math.round((i + 1) / pages.length * 100)); }).from(pages[i]).toContainer().toCanvas().toPdf();
                }
                await w.save();
            } else { window.updateProgressBar(50); await html2pdf().set(opt).from(el).save(); window.updateProgressBar(100); }
            setTimeout(() => { window.hideProgressBar(); onClose(); window.showNotification("تم تحميل الملف بنجاح ✅"); }, 500);
        } catch (e) { console.error(e); window.hideProgressBar(); window.showNotification("حدث خطأ أثناء التنزيل ⚠️"); }
    }, 400);
}
window.executeFormPdfDownload = () => exportPdfPages('printableFormArea', 'formPdfContentArea', '.pdf-print-page', window.currentPdfFileName, window.closeFormPdfModal);

function copyTextUniversal(text, onDone) {
    const fallback = () => {
        const ta = document.createElement("textarea"); ta.value = text; ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
        document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, 999999);
        try { document.execCommand('copy'); } catch {} document.body.removeChild(ta); onDone();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(onDone).catch(fallback);
    else fallback();
}

window.copyAiText = (btn, enc) => copyTextUniversal(decodeURIComponent(enc), () => {
    const orig = btn.innerHTML; btn.innerHTML = '✅ تم النسخ'; setTimeout(() => btn.innerHTML = orig, 2000);
    window.showNotification("تم نسخ النص بنجاح 📋");
});

window.formatMemberDataAsText = function(alias) {
    let u = window.MEMBERS_DATABASE[alias];
    if (!u && alias) {
        const t = String(alias).trim();
        u = Object.values(window.MEMBERS_DATABASE).find(m => String(m.fullName).trim() === t);
    }
    if (!u) return "";
    const sec = (title, list) => !list?.length ? "" : `[ ${title} ]\n` + list.map(i => i.label ? `- ${i.label}: ${(i.label === "أسماء الأبناء" || i.label === "الأبناء") ? window.cleanChildrenNames(i.val) : i.val}` : `- ${i.title} | الكتاب: ${i.doc || 'لا يوجد'} | التاريخ: ${i.date || 'لا يوجد'}`).join('\n') + "\n\n";
    return `==============================\nالاسم الكامل: ${u.fullName}\n==============================\n\n` + sec("المعلومات الأساسية", u.basic) + sec("الدورات والمهارات", u.skills) + sec("معلومات السكن", u.housing) + sec("العمل والمسؤوليات", u.work) + sec("السجل الانضباطي", u.punishments) + sec("كتب الشكر والتقدير", u.awards);
};

window.copyMemberInfo = function() {
    let txt = window.formatMemberDataAsText(window.currentActiveAlias || $('profileFullName')?.innerText?.trim());
    if (!txt) {
        const name = $('profileFullName')?.innerText, pills = document.querySelectorAll('#primaryDetailsContainer .inset-pill');
        if (name && pills.length) txt = `==============================\nالاسم الكامل: ${name}\n==============================\n\n[ المعلومات الأساسية ]\n` + Array.from(pills).map(p => `- ${p.querySelector('.label')?.innerText}: ${p.querySelector('.value')?.innerText}`).join('\n');
    }
    if (!txt) return window.showNotification("⚠️ تعذر العثور على بيانات لنسخها!");
    copyTextUniversal(txt, () => window.showNotification("تم نسخ معلومات العضو بنجاح 📋✅"));
};

window.buildNameBoxesHtml = function(fullName) {
    const p = fullName.replace(/(عبد|ابو|أبو) /g, "$1_").split(/\s+/).map(x => x.replace(/_/g, " "));
    let [first="-", father="-", g1="-", g2="-", sur] = [p[0], p[1], p[2], p[3], p.slice(4).join(" ")];
    if (p.length === 4) { sur = p[3]; g2 = "-"; } else if (p.length === 3) { sur = p[2]; g1 = g2 = "-"; } else if (p.length === 2) { sur = p[1]; father = g1 = g2 = "-"; }
    return `<div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:15px;direction:rtl;">${[['الاسم الأول',first],['اسم الأب',father],['الجد الأول',g1],['الجد الثاني',g2],['اللقب',sur||'-']].map(([l,v]) => `<div style="flex:1;border:1px solid #d3c4b1;border-radius:6px;overflow:hidden;text-align:center;background:#fff;"><div style="background:#e8dcc8;color:#5a3a22;font-size:11px;padding:5px;font-weight:bold;">${l}</div><div style="color:#333;font-size:13px;font-weight:bold;padding:8px;">${v}</div></div>`).join('')}</div>`;
};

window.openPdfPreview = function() {
    if (!window.currentActiveAlias) return;
    const u = window.MEMBERS_DATABASE[window.currentActiveAlias], tc = '#0B132B';
    const frame = 'width:210mm;height:294mm;max-height:294mm;background:#fff;padding:15mm;box-sizing:border-box;font-family:Arial,sans-serif;direction:rtl;position:relative;overflow:hidden;margin:0 auto;color:#333;';
    const borders = `<div style="position:absolute;inset:5mm;border:3px solid ${tc};border-radius:15px;pointer-events:none;"></div><div style="position:absolute;inset:7mm;border:1px solid ${tc};border-radius:10px;pointer-events:none;"></div>`;
    const grid = (title, list, extra = '') => !list?.length ? "" : `<div style="margin-bottom:20px;"><div style="background:${tc};color:#fff;padding:6px 15px;font-weight:bold;border-radius:6px;margin-bottom:12px;font-size:14px;display:inline-block;">${title}</div>${extra}<div style="display:flex;flex-wrap:wrap;gap:12px;">${list.map(i => `<div style="width:calc(50% - 6px);background:#fdfaf7;padding:10px;border:1px solid #e0d5c1;border-radius:6px;font-size:13px;display:flex;align-items:center;box-sizing:border-box;"><strong style="color:${tc};margin-left:8px;white-space:nowrap;">${i.label}:</strong><span style="font-weight:bold;color:#222;">${(i.label === "أسماء الأبناء" || i.label === "الأبناء") ? window.cleanChildrenNames(i.val) : i.val}</span></div>`).join('')}</div></div>`;
    const tbl = (title, list) => !list?.length ? "" : `<div style="margin-bottom:20px;"><div style="background:${tc};color:#fff;padding:6px 15px;font-weight:bold;border-radius:6px;margin-bottom:12px;font-size:14px;display:inline-block;">${title}</div><table style="width:100%;border-collapse:collapse;font-size:13px;text-align:center;"><thead><tr>${['النوع','رقم الكتاب','التاريخ'].map(h => `<th style="background:#f4eee6;color:${tc};border:1px solid #c4b5a2;padding:10px;">${h}</th>`).join('')}</tr></thead><tbody>${list.map(i => `<tr><td style="border:1px solid #c4b5a2;padding:10px;">${i.title||'-'}</td><td style="border:1px solid #c4b5a2;padding:10px;">${i.doc||'-'}</td><td style="border:1px solid #c4b5a2;padding:10px;">${i.date||'-'}</td></tr>`).join('')}</tbody></table></div>`;
    const skills = [];
    u.skills.forEach(s => {
        if (s.label === "دورة عسكرية" || s.label === "عسكرية") {
            const v = String(s.val), nm = v.match(/\d+/);
            skills.push({ label: "دورة عسكرية", val: v.includes("نعم") ? "نعم" : "كلا" });
            if (v.includes("نعم") && nm) skills.push({ label: "عدد الدورات", val: nm[0] });
        } else skills.push(s);
    });
    const p1 = `<div class="pdf-profile-page" style="${frame}">${borders}<div style="position:relative;z-index:2;padding:5mm;"><table style="width:100%;border:none;margin-bottom:20px;border-bottom:2px solid ${tc};padding-bottom:10px;"><tr><td style="width:33%;"><div style="font-size:16px;font-weight:bold;">تجمع شباب الشريعة</div><div style="font-size:14px;">مديرية البصرة</div></td><td style="width:34%;text-align:center;"><div style="display:inline-block;border:2px solid ${tc};border-radius:25px;padding:6px 18px;color:${tc};font-weight:bold;font-size:17px;">معلومات الملف الشخصي</div></td><td style="width:33%;text-align:left;"><img src="${window.parseImageUrl(u.avatar)}" style="height:80px;width:80px;border-radius:8px;object-fit:cover;border:2px solid ${tc};"></td></tr></table>${grid("المعلومات الأساسية", u.basic, window.buildNameBoxesHtml(u.fullName))}${grid("معلومات السكن", u.housing)}</div></div>`;
    const p2 = `<div class="pdf-profile-page" style="${frame}">${borders}<div style="position:relative;z-index:2;padding:5mm 5mm 20mm;">${grid("الدورات والمهارات", skills)}${tbl("العمل والمسؤوليات", u.work)}${tbl("كتب الشكر والتقدير", u.awards)}${tbl("السجل الانضباطي", u.punishments)}</div><div style="position:absolute;bottom:15mm;left:15mm;right:15mm;border-top:2px dashed ${tc};padding-top:10px;font-size:14px;z-index:3;"><strong>مسؤول الموارد :</strong> <span style="font-weight:bold;">محمد بشير الحلفي</span></div></div>`;
    $('pdfContentArea').innerHTML = `<div id="printableProfileArea" style="background:transparent;direction:ltr;margin:0 auto;width:210mm;">${p1}${p2}</div>`;
    show('pdfPreviewModal');
};
window.closePdfPreview = () => hide('pdfPreviewModal');
window.executePdfDownload = () => {
    const u = window.MEMBERS_DATABASE[window.currentActiveAlias];
    exportPdfPages('printableProfileArea', 'pdfContentArea', '.pdf-profile-page', `ملف_معلومات_${u.fullName.replace(/\s+/g, '_')}.pdf`, window.closePdfPreview);
};

// ==================== 12. المساعد الذكي (Gemini بملء الشاشة + الصور) ====================
window.openCustomConfirm = () => show('customConfirmModal');
window.closeCustomConfirm = () => hide('customConfirmModal');
window.executeClearChat = () => { window.aiSessions = []; window.createNewAiSession(true); hide('customConfirmModal'); window.showNotification("تم مسح الدردشات 🗑️"); };

window.initAiSessionsData = function() {
    try {
        const saved = localStorage.getItem('tajammu_ai_sessions_v2');
        if (saved) window.aiSessions = JSON.parse(saved) || [];
        else {
            const old = JSON.parse(localStorage.getItem('tajammu_ai_chat') || '[]');
            if (old.length) {
                window.aiSessions = [{ id: 'session_' + Date.now(), title: 'محادثة سابقة', messages: old.map((m, i) => ({ id: `msg_old_${i}_${Date.now()}`, role: m.role === 'user' ? 'user' : 'ai', text: m.text, rawText: m.copyRaw ? decodeURIComponent(m.copyRaw) : m.text.replace(/<br>/g, '\n').replace(/<[^>]*>/g, ''), time: 'سابقاً' })) }];
                window.saveAiSessionsData();
            }
        }
    } catch { window.aiSessions = []; }
    if (!window.aiSessions.length) window.createNewAiSession(false);
    else if (!window.aiSessions.some(s => s.id === window.currentAiSessionId)) window.currentAiSessionId = window.aiSessions[0].id;
};
window.saveAiSessionsData = () => { try { localStorage.setItem('tajammu_ai_sessions_v2', JSON.stringify(window.aiSessions)); } catch {} };

window.ensureGeminiScreenBuilt = function() {
    if ($('geminiFullScreen')) return;
    const st = document.createElement('style');
    st.textContent = `@keyframes sajiSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}#geminiFullScreen{position:fixed;inset:0;width:100%;height:100dvh;background:var(--bg-main,#0B132B);z-index:9500;display:flex;flex-direction:column;direction:rtl;font-family:'Segoe UI',Tahoma,sans-serif;color:var(--text-main,#fff);overflow:hidden}#geminiFullScreen.hidden{display:none!important}body.light-mode #geminiFullScreen{background:#f4f7f6;color:#0B132B}.gemini-top-bar{min-height:56px;padding:env(safe-area-inset-top,0) 14px 0;background:var(--panel-bg,#1C2541);border-bottom:1px solid rgba(0,180,216,.25);display:flex;align-items:center;justify-content:space-between;flex-shrink:0}body.light-mode .gemini-top-bar{background:#fff;border-bottom:1px solid #ddd}.gemini-body-wrap{display:flex;flex:1;min-height:0;position:relative;overflow:hidden}.gemini-right-sidebar{width:270px;background:rgba(18,25,43,.98);border-left:1px solid rgba(0,180,216,.2);display:flex;flex-direction:column;transition:transform .3s;z-index:100;flex-shrink:0;height:100%}body.light-mode .gemini-right-sidebar{background:#eef2f5;border-left:1px solid #ccc}.gemini-sidebar-header{padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.08)}.gemini-new-chat-btn{width:100%;padding:10px 14px;background:linear-gradient(135deg,#00B4D8,#0077B6);color:#fff;border:none;border-radius:25px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}.gemini-sessions-list{flex:1;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:6px}.gemini-session-item{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:10px;cursor:pointer;background:rgba(255,255,255,.03);border:1px solid transparent}body.light-mode .gemini-session-item{background:rgba(0,0,0,.03)}.gemini-session-item.active{background:rgba(0,180,216,.2);border-color:var(--gold,#00B4D8);font-weight:bold}.gemini-session-title{font-size:.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:185px}.gemini-del-session-btn{background:transparent;border:none;color:#ef4444;cursor:pointer;padding:2px 6px}.gemini-main-area{flex:1;display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.gemini-messages-box{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:16px;display:flex;flex-direction:column;gap:14px}.gemini-msg-card{max-width:86%;padding:12px 16px;border-radius:16px;line-height:1.65;font-size:.95rem;word-wrap:break-word;box-shadow:0 3px 10px rgba(0,0,0,.1);flex-shrink:0}.gemini-msg-card.user{align-self:flex-start;background:linear-gradient(135deg,#0077B6,#023E8A);color:#fff;border-bottom-right-radius:4px}.gemini-msg-card.ai{align-self:flex-end;background:var(--panel-bg,#1C2541);border:1px solid rgba(0,180,216,.25);border-bottom-left-radius:4px;width:100%;max-width:820px}body.light-mode .gemini-msg-card.ai{background:#fff;color:#111;border-color:#cce3de}.gemini-msg-header{display:flex;align-items:center;gap:8px;margin-bottom:6px;font-size:.82rem;font-weight:bold;opacity:.9}.gemini-msg-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:8px;padding-top:6px;border-top:1px dashed rgba(255,255,255,.15)}.gemini-action-icon-btn{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);color:inherit;padding:4px 10px;border-radius:8px;cursor:pointer;font-size:.78rem}body.light-mode .gemini-msg-card.ai .gemini-action-icon-btn{background:#f0f4f8;border-color:#d9e2ec;color:#333}.gemini-input-zone{padding:8px 12px calc(10px + env(safe-area-inset-bottom,0));background:var(--panel-bg,#1C2541);border-top:1px solid rgba(0,180,216,.2);display:flex;flex-direction:column;gap:6px;flex-shrink:0}body.light-mode .gemini-input-zone{background:#fff;border-top:1px solid #ddd}.gemini-quick-tools{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.gemini-chip-btn{background:rgba(0,180,216,.12);border:1px solid rgba(0,180,216,.35);color:inherit;padding:4px 10px;border-radius:18px;font-size:.76rem;white-space:nowrap;cursor:pointer}body.light-mode .gemini-chip-btn{background:#e0f2fe}.gemini-attachment-preview{display:flex;align-items:center;gap:10px;background:rgba(0,180,216,.12);border:1px dashed #00B4D8;padding:6px 10px;border-radius:10px;max-width:900px;width:100%;margin:0 auto}.gemini-attachment-preview img{width:42px;height:42px;object-fit:cover;border-radius:6px}.gemini-input-row{display:flex;align-items:center;gap:8px;max-width:900px;width:100%;margin:0 auto}.gemini-plus-btn,.gemini-send-btn{width:42px;height:42px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0}.gemini-plus-btn{border:1.5px solid rgba(0,180,216,.5);background:rgba(0,180,216,.12);color:var(--gold,#00B4D8);font-size:1.2rem;font-weight:bold}.gemini-send-btn{border:none;background:linear-gradient(135deg,#00B4D8,#0077B6);color:#fff;font-size:1.1rem}.gemini-textarea{flex:1;min-height:42px;max-height:100px;padding:9px 14px;border-radius:22px;border:1.5px solid rgba(0,180,216,.4);background:rgba(0,0,0,.2);color:inherit;font-family:inherit;font-size:.92rem;resize:none;outline:none}body.light-mode .gemini-textarea{background:#f8fafc;color:#111}.gemini-mobile-menu-btn{display:none;background:transparent;border:1px solid rgba(0,180,216,.4);color:inherit;padding:5px 10px;border-radius:8px;cursor:pointer;font-weight:bold}@media(max-width:900px){.gemini-mobile-menu-btn{display:inline-flex;align-items:center;gap:5px}.gemini-right-sidebar{position:absolute;top:0;right:0;bottom:0;transform:translateX(100%);box-shadow:-5px 0 25px rgba(0,0,0,.5)}.gemini-right-sidebar.open{transform:translateX(0)}.gemini-msg-card{max-width:94%}}.gemini-typing-box{display:flex;align-items:center;gap:10px;color:var(--gold,#00B4D8);font-weight:bold}`;
    document.head.appendChild(st);

    const div = document.createElement('div'); div.id = 'geminiFullScreen'; div.className = 'hidden';
    div.innerHTML = `
        <div class="gemini-top-bar">
            <div style="display:flex;align-items:center;gap:8px;"><button class="gemini-mobile-menu-btn" onclick="window.toggleGeminiSidebar()">☰ المحادثات</button><span style="font-size:1.35rem;">✨</span><div><h3 style="margin:0;font-size:.98rem;color:var(--gold,#00B4D8);">مساعد التجمع الذكي (Gemini)</h3><span style="font-size:.68rem;opacity:.75;">تجمع شباب الشريعة - مديرية البصرة</span></div></div>
            <button class="panel-btn mini-btn" style="padding:6px 14px;border-radius:18px;font-weight:bold;" onclick="window.closeChatModal()">↩ خروج</button>
        </div>
        <div class="gemini-body-wrap">
            <div class="gemini-right-sidebar" id="geminiRightSidebar">
                <div class="gemini-sidebar-header"><button class="gemini-new-chat-btn" onclick="window.createNewAiSession(true)">➕ محادثة جديدة</button></div>
                <div style="padding:8px 14px 4px;font-size:.75rem;opacity:.7;font-weight:bold;">سجل المحادثات المحفوظة في جهازك:</div>
                <div class="gemini-sessions-list" id="geminiSessionsList"></div>
            </div>
            <div class="gemini-main-area" onclick="window.closeGeminiSidebarOnMobile()">
                <div class="gemini-messages-box" id="geminiMessagesBox"></div>
                <div class="gemini-input-zone">
                    <div id="geminiImagePreviewBar" class="gemini-attachment-preview hidden"><img id="geminiPreviewImg" src=""><div style="flex:1;font-size:.8rem;"><div style="font-weight:bold;color:var(--gold,#00B4D8);">📷 تم إرفاق صورة للتحليل</div><div style="opacity:.8;font-size:.74rem;">اكتب سؤالك حول الصورة أو اضغط إرسال مباشرة</div></div><button onclick="window.clearAiImageSelection()" style="background:rgba(239,68,68,.2);border:1px solid #ef4444;color:#ff6b6b;border-radius:50%;width:26px;height:26px;cursor:pointer;font-weight:bold;">✕</button></div>
                    <div class="gemini-quick-tools">
                        <button class="gemini-chip-btn" onclick="window.insertQuickPrompt('اكتب تقرير نشاط إعلامي مفصل حول: ')">📝 كتابة تقرير نشاط</button>
                        <button class="gemini-chip-btn" onclick="window.insertQuickPrompt('اكتب كليشة كتاب شكر وتقدير رسمي موجه إلى: ')">🏅 كليشة كتاب شكر</button>
                        <button class="gemini-chip-btn" onclick="window.insertQuickPrompt('ضع خطة برنامج شبابي متكامل لشهر: ')">📅 خطة برنامج</button>
                        <button class="gemini-chip-btn" onclick="document.getElementById('geminiImageInput').click()">📷 رفع صورة واستخراج نصها</button>
                    </div>
                    <div class="gemini-input-row">
                        <input type="file" id="geminiImageInput" accept="image/*" style="display:none;" onchange="window.handleAiImageSelect(event)">
                        <button class="gemini-plus-btn" onclick="document.getElementById('geminiImageInput').click()" title="إرفاق صورة">➕</button>
                        <textarea id="geminiPromptInput" class="gemini-textarea" rows="1" placeholder="اكتب سؤالك هنا، أو اضغط (➕) لرفع صورة..." onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();window.sendChatMessage();}"></textarea>
                        <button class="gemini-send-btn" onclick="window.sendChatMessage()" title="إرسال">➤</button>
                    </div>
                </div>
            </div>
        </div>`;
    document.body.appendChild(div);
};

window.handleAiImageSelect = function(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return window.showNotification("⚠️ يرجى اختيار ملف صورة صالح فقط");
    const reader = new FileReader();
    reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
            const c = document.createElement('canvas'), MAX = 1100;
            let w = img.width, h = img.height;
            if (w > h && w > MAX) { h *= MAX / w; w = MAX; } else if (h > MAX) { w *= MAX / h; h = MAX; }
            c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
            const dataUrl = c.toDataURL('image/jpeg', 0.82);
            window.pendingAiImage = { dataUrl, base64: dataUrl.split(',')[1], mimeType: 'image/jpeg' };
            if ($('geminiPreviewImg')) { $('geminiPreviewImg').src = dataUrl; show('geminiImagePreviewBar'); }
            if ($('geminiPromptInput') && !$('geminiPromptInput').value.trim()) { $('geminiPromptInput').placeholder = "اكتب ماذا تريد من الصورة..."; $('geminiPromptInput').focus(); }
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
};

window.clearAiImageSelection = () => { window.pendingAiImage = null; if ($('geminiImageInput')) $('geminiImageInput').value = ''; hide('geminiImagePreviewBar'); if ($('geminiPromptInput')) $('geminiPromptInput').placeholder = "اكتب سؤالك هنا، أو اضغط (➕) لرفع صورة..."; };
window.toggleGeminiSidebar = () => $('geminiRightSidebar')?.classList.toggle('open');
window.closeGeminiSidebarOnMobile = () => { if (window.innerWidth <= 900) $('geminiRightSidebar')?.classList.remove('open'); };
window.insertQuickPrompt = t => { if ($('geminiPromptInput')) { $('geminiPromptInput').value = t; $('geminiPromptInput').focus(); } };

window.openChatModal = () => {
    hide('aiChatModal'); window.ensureGeminiScreenBuilt(); window.initAiSessionsData();
    window.renderGeminiSidebar(); window.renderCurrentGeminiMessages(); show('geminiFullScreen');
    setTimeout(() => $('geminiPromptInput')?.focus(), 150);
};
window.closeChatModal = () => { hide('geminiFullScreen'); hide('aiChatModal'); };

window.createNewAiSession = (render = true) => {
    const s = { id: 'session_' + Date.now(), title: 'محادثة جديدة', messages: [] };
    window.aiSessions.unshift(s); window.currentAiSessionId = s.id; window.saveAiSessionsData();
    if (render) { window.renderGeminiSidebar(); window.renderCurrentGeminiMessages(); window.closeGeminiSidebarOnMobile(); $('geminiPromptInput')?.focus(); }
};
window.switchAiSession = id => { window.currentAiSessionId = id; window.renderGeminiSidebar(); window.renderCurrentGeminiMessages(); window.closeGeminiSidebarOnMobile(); };
window.deleteAiSession = (e, id) => {
    e.stopPropagation(); window.aiSessions = window.aiSessions.filter(s => s.id !== id);
    if (!window.aiSessions.length) window.createNewAiSession(false);
    else if (window.currentAiSessionId === id) window.currentAiSessionId = window.aiSessions[0].id;
    window.saveAiSessionsData(); window.renderGeminiSidebar(); window.renderCurrentGeminiMessages(); window.showNotification("تم حذف المحادثة 🗑️");
};
window.deleteSingleAiMessage = id => {
    const s = window.aiSessions.find(x => x.id === window.currentAiSessionId); if (!s) return;
    s.messages = s.messages.filter(m => m.id !== id); window.saveAiSessionsData(); window.renderCurrentGeminiMessages(); window.showNotification("تم حذف الرسالة 🗑️");
};

window.renderGeminiSidebar = () => {
    const el = $('geminiSessionsList'); if (!el) return;
    el.innerHTML = window.aiSessions.map(s => `<div class="gemini-session-item ${s.id === window.currentAiSessionId ? 'active' : ''}" onclick="window.switchAiSession('${s.id}')"><div class="gemini-session-title">💬 ${s.title}</div><button class="gemini-del-session-btn" onclick="window.deleteAiSession(event,'${s.id}')">🗑️</button></div>`).join('');
};

window.renderCurrentGeminiMessages = () => {
    const box = $('geminiMessagesBox'); if (!box) return;
    const s = window.aiSessions.find(x => x.id === window.currentAiSessionId);
    const welcome = `<div class="gemini-msg-card ai"><div class="gemini-msg-header">🤖 المساعد الذكي (تجمع شباب الشريعة)</div><div>مرحباً بك! يمكنك طرح أي سؤال، أو طلب كتابة التقارير وكتب الشكر، أو الضغط على زر <strong>(➕)</strong> لإرفاق صورة واستخراج النصوص منها.</div></div>`;
    box.innerHTML = welcome + (s?.messages || []).map(m => `
        <div class="gemini-msg-card ${m.role === 'user' ? 'user' : 'ai'}" id="${m.id}">
            <div class="gemini-msg-header">${m.role === 'user' ? '👤 أنت' : '🤖 المساعد الذكي'}</div>
            ${m.attachedImage ? `<img src="${m.attachedImage}" style="max-width:220px;max-height:180px;border-radius:10px;border:1.5px solid rgba(255,255,255,.4);display:block;margin-bottom:10px;">` : ''}
            <div>${m.text}</div>
            <div class="gemini-msg-actions">
                <button class="gemini-action-icon-btn" onclick="window.copyAiText(this,'${encodeURIComponent(m.rawText || '')}')">📋 نسخ</button>
                <button class="gemini-action-icon-btn del" onclick="window.deleteSingleAiMessage('${m.id}')">🗑️ حذف</button>
            </div>
        </div>`).join('');
    box.scrollTop = box.scrollHeight;
};

window.retryLastAiMessage = encodedMsg => {
    const inp = $('geminiPromptInput');
    if (inp) { inp.value = decodeURIComponent(encodedMsg); window.sendChatMessage(); }
};

window.sendChatMessage = async function() {
    if (window._isAiSending) return;
    window.ensureGeminiScreenBuilt();
    const inp = $('geminiPromptInput') || $('aiChatInput'); if (!inp) return;
    let msg = inp.value.trim(); const imgObj = window.pendingAiImage;
    if (!msg && !imgObj) return;
    if (!msg && imgObj) msg = "قم بقراءة هذه الصورة واستخراج النص والتفاصيل الموجودة فيها بدقة ووضوح.";
    inp.value = ''; window.clearAiImageSelection();

    const s = window.aiSessions.find(x => x.id === window.currentAiSessionId); if (!s) return;
    if (!s.messages.length) { s.title = (imgObj ? '📷 ' : '') + msg.slice(0, 26) + (msg.length > 26 ? '...' : ''); window.renderGeminiSidebar(); }
    s.messages.push({ id: `msg_${Date.now()}_u`, role: 'user', text: msg.replace(/\n/g, '<br>'), rawText: msg, attachedImage: imgObj?.dataUrl || null });
    window.saveAiSessionsData(); window.renderCurrentGeminiMessages();

    window._isAiSending = true;
    const box = $('geminiMessagesBox'), tempId = 'temp_ai_' + Date.now();
    const steps = imgObj ? ["🔍 جاري فحص الصورة وقراءة النصوص...", "🧠 جاري تحليل المحتوى...", "✍️ جاري كتابة الإجابة النهائية..."] : ["⏳ جاري الكتابة...", "🧠 جاري التفكير وتحليل الطلب...", "✍️ جاري صياغة النص الكامل..."];
    box.insertAdjacentHTML('beforeend', `<div class="gemini-msg-card ai" id="${tempId}"><div class="gemini-msg-header">🤖 المساعد الذكي</div><div class="gemini-typing-box" id="${tempId}_st"><div style="width:18px;height:18px;border:3px solid rgba(0,180,216,.3);border-top-color:#00B4D8;border-radius:50%;animation:sajiSpin .8s linear infinite;"></div><span>${steps[0]}</span></div></div>`);
    box.scrollTop = box.scrollHeight;
    let idx = 0;
    const timer = setInterval(() => { idx = (idx + 1) % steps.length; const st = $(tempId + '_st'); if (st) st.querySelector('span').textContent = steps[idx]; }, 2200);

    const ctrl = new AbortController();
    const abortTimer = setTimeout(() => ctrl.abort(), 45000);

    try {
        const ctx = s.messages.slice(-7, -1).map(m => `${m.role === 'user' ? 'المستخدم' : 'المساعد'}: ${m.rawText}`).join('\n');
        const payload = { prompt: `أنت مساعد ذكي خاص بكادر (تجمع شباب الشريعة - مديرية البصرة). مهمتك مساعدة الكادر في كتابة تقارير الأنشطة المفصلة، كليشات كتب الشكر، التخطيط للبرامج، وقراءة الصور والوثائق المرفقة واستخراج النصوص منها بدقة واحترافية.\n\n${ctx ? 'سياق المحادثة السابقة:\n' + ctx + '\n\n' : ''}طلب المستخدم الحالي:\n${msg}` };
        if (imgObj) { payload.imageBase64 = imgObj.base64; payload.imageMimeType = imgObj.mimeType; }

        const res = await fetch(GAS_AI_URL, {
            method: 'POST', redirect: 'follow', signal: ctrl.signal,
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
        });
        clearInterval(timer); clearTimeout(abortTimer);
        if (!res.ok) throw new Error(`خطأ من الخادم (HTTP ${res.status})`);

        const rawBody = await res.text();
        let data;
        try { data = JSON.parse(rawBody); }
        catch { throw new Error("المصدر لم يرجع بيانات صالحة — تأكد من نشر سكربت Google Apps Script بصلاحية (Anyone)"); }

        const replyText = data.text || data.reply || data.response || data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (data.success === false || !replyText) throw new Error(data.error || "لم يُرجع المصدر رداً — تحقق من مفتاح الـ API واسم الموديل في Google Apps Script");

        const formatted = String(replyText).replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--gold,#00B4D8);">$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
        s.messages.push({ id: `msg_${Date.now()}_ai`, role: 'ai', text: formatted, rawText: String(replyText) });
        window.saveAiSessionsData(); window.renderCurrentGeminiMessages();
    } catch (err) {
        clearInterval(timer); clearTimeout(abortTimer);
        const errMsg = err?.name === 'AbortError' ? 'انتهت مهلة الانتظار ولم يستجب السيرفر.' : (err?.message || 'فشل الاتصال بالمصدر.');
        if ($(tempId)) {
            $(tempId).innerHTML = `<div class="gemini-msg-header">🤖 المساعد الذكي</div><div style="color:#ef4444;font-weight:bold;margin-bottom:8px;">⚠️ ${errMsg}</div><button class="gemini-action-icon-btn" onclick="window.retryLastAiMessage('${encodeURIComponent(msg)}')">🔄 إعادة المحاولة</button>`;
        }
    } finally {
        window._isAiSending = false;
    }
};

// ==================== 13. بوابة التحقق عبر تيليجرام + توثيق رقم الهاتف الإلزامي + المراقبة الأمنية الحية ====================
const TG_USER_STORAGE_KEY = "syg_telegram_user_v2";
const TG_PENDING_PHONE_KEY = "syg_pending_phone_v1";
const TG_PENDING_GEO_KEY = "syg_pending_geo_v1";
const TELEGRAM_BOT_ID = "9055027443";
const REQUIRE_STRICT_GPS = false; // اجعلها true إذا أردت منع الدخول نهائياً لمن يرفض إذن GPS

window._tgSessionWatchTimer = null;
window._tgPhonePollTimer = null;
window._isCheckingTgSession = false;

// تنظيف أي جلسات قديمة قبل فرض توثيق رقم الهاتف الإلزامي
try { localStorage.removeItem("syg_telegram_user_v1"); } catch {}

window.getSavedTelegramUser = function() {
    try {
        const raw = localStorage.getItem(TG_USER_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return (parsed && parsed.id && parsed.session_token && parsed.phone_verified) ? parsed : null;
    } catch {
        return null;
    }
};

window.saveTelegramUser = function(userObj) {
    try {
        localStorage.setItem(TG_USER_STORAGE_KEY, JSON.stringify(userObj));
    } catch {}
};

window.clearTelegramUser = function() {
    try {
        localStorage.removeItem(TG_USER_STORAGE_KEY);
        localStorage.removeItem(TG_PENDING_PHONE_KEY);
    } catch {}
};

function getCleanReturnUrl() {
    return window.location.origin + window.location.pathname;
}

function setTgAvatarElement(imgEl, fallbackEl, photoUrl, displayName) {
    if (!imgEl || !fallbackEl) return;
    const initial = (String(displayName || "👤").trim().charAt(0) || "👤").toUpperCase();
    fallbackEl.innerText = initial;

    if (photoUrl && String(photoUrl).trim()) {
        imgEl.onerror = function() {
            imgEl.classList.add('hidden');
            fallbackEl.classList.remove('hidden');
        };
        imgEl.onload = function() {
            imgEl.classList.remove('hidden');
            fallbackEl.classList.add('hidden');
        };
        imgEl.src = photoUrl;
    } else {
        imgEl.removeAttribute('src');
        imgEl.classList.add('hidden');
        fallbackEl.classList.remove('hidden');
    }
}

window.renderTelegramUserProfileUI = function(user) {
    if (!user || !user.id) {
        hide('loginTgUserCard');
        hide('navbarTgChip');
        hide('sidebarTgUserCard');
        return;
    }

    const fullName = user.full_name || [user.first_name, user.last_name].filter(Boolean).join(' ').trim() || 'مستخدم تيليجرام';
    const firstName = user.first_name || fullName.split(' ')[0] || 'حسابي';
    const usernameClean = user.username ? ('@' + String(user.username).replace(/^@/, '')) : 'بدون معرّف';
    const idText = String(user.id);
    const phoneText = user.phone || 'موثّق ✅';
    const photoUrl = user.photo_url || '';
    const loginTime = user.login_time || user.auth_date_text || '-';
    const locationLabel = user.location_label || 'غير محدد';

    setTgAvatarElement($('loginTgAvatar'), $('loginTgAvatarFallback'), photoUrl, fullName);
    if ($('loginTgName')) $('loginTgName').innerText = fullName;
    if ($('loginTgUsername')) $('loginTgUsername').innerText = user.phone || usernameClean;
    if ($('loginTgId')) $('loginTgId').innerText = 'ID: ' + idText;
    show('loginTgUserCard');

    setTgAvatarElement($('navbarTgAvatar'), $('navbarTgAvatarFallback'), photoUrl, fullName);
    if ($('navbarTgName')) $('navbarTgName').innerText = firstName;
    show('navbarTgChip');

    setTgAvatarElement($('sidebarTgAvatar'), $('sidebarTgAvatarFallback'), photoUrl, fullName);
    if ($('sidebarTgName')) $('sidebarTgName').innerText = fullName;
    if ($('sidebarTgUsername')) $('sidebarTgUsername').innerText = user.phone || usernameClean;
    if ($('sidebarTgId')) $('sidebarTgId').innerText = 'ID: ' + idText;
    show('sidebarTgUserCard');

    setTgAvatarElement($('tgModalAvatar'), $('tgModalAvatarFallback'), photoUrl, fullName);
    if ($('tgModalFullName')) $('tgModalFullName').innerText = fullName;
    if ($('tgModalUsernameTop')) $('tgModalUsernameTop').innerText = usernameClean;
    if ($('tgModalId')) $('tgModalId').innerText = idText;
    if ($('tgModalPhone')) $('tgModalPhone').innerText = phoneText;
    if ($('tgModalUsername')) $('tgModalUsername').innerText = usernameClean;
    if ($('tgModalLoginTime')) $('tgModalLoginTime').innerText = loginTime;
    if ($('tgModalLocation')) $('tgModalLocation').innerText = locationLabel;
};

function setTgGateStatus(msg, colorVar) {
    const el = $('tgAuthStatus');
    if (!el) return;
    if (!msg) {
        el.classList.add('hidden');
        return;
    }
    el.innerText = msg;
    el.style.color = colorVar || 'var(--gold)';
    el.classList.remove('hidden');
}

// ==================== التقاط الموقع الجغرافي (GPS الدقيق + الشبكة IP) ====================
async function fetchWithTimeout(url, ms = 3500) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
        const res = await fetch(url, { signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
    } catch (e) {
        clearTimeout(timer);
        return null;
    }
}

async function fetchIpGeoInfo() {
    const d1 = await fetchWithTimeout('https://ipwho.is/', 3500);
    if (d1 && d1.success !== false && d1.ip) {
        return {
            ip: d1.ip || '',
            ipCountry: d1.country || '',
            ipCity: [d1.city, d1.region].filter(Boolean).join(' / '),
            ipIsp: (d1.connection && (d1.connection.isp || d1.connection.org)) || '',
            ipLat: d1.latitude || '',
            ipLng: d1.longitude || ''
        };
    }

    const d2 = await fetchWithTimeout('https://ipapi.co/json/', 3500);
    if (d2 && d2.ip) {
        return {
            ip: d2.ip || '',
            ipCountry: d2.country_name || '',
            ipCity: [d2.city, d2.region].filter(Boolean).join(' / '),
            ipIsp: d2.org || '',
            ipLat: d2.latitude || '',
            ipLng: d2.longitude || ''
        };
    }

    return { ip: '', ipCountry: '', ipCity: '', ipIsp: '', ipLat: '', ipLng: '' };
}

function getBrowserGpsLocation() {
    return new Promise(resolve => {
        if (!navigator.geolocation) {
            resolve({ ok: false, error: 'المتصفح لا يدعم GPS' });
            return;
        }
        let settled = false;
        const hardTimer = setTimeout(() => {
            if (!settled) {
                settled = true;
                resolve({ ok: false, error: 'انتهت مهلة تحديد GPS' });
            }
        }, 7000);

        navigator.geolocation.getCurrentPosition(
            async pos => {
                if (settled) return;
                settled = true;
                clearTimeout(hardTimer);
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;
                const accuracy = pos.coords.accuracy;

                let gpsAddress = '';
                try {
                    const rev = await fetchWithTimeout(
                        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lng)}&localityLanguage=ar`,
                        2800
                    );
                    if (rev) {
                        gpsAddress = [rev.locality, rev.city, rev.principalSubdivision, rev.countryName]
                            .filter(Boolean)
                            .filter((v, i, arr) => arr.indexOf(v) === i)
                            .join('، ');
                    }
                } catch {}

                resolve({ ok: true, gpsLat: lat, gpsLng: lng, gpsAccuracy: accuracy, gpsAddress });
            },
            err => {
                if (settled) return;
                settled = true;
                clearTimeout(hardTimer);
                const errMap = {
                    1: 'تم رفض إذن الموقع',
                    2: 'الموقع غير متوفر حالياً',
                    3: 'انتهت مهلة GPS'
                };
                resolve({ ok: false, error: errMap[err?.code] || 'تعذر قراءة GPS' });
            },
            { enableHighAccuracy: true, timeout: 6500, maximumAge: 60000 }
        );
    });
}

async function collectDeviceLocation(requestGps = true) {
    const [gpsRes, ipRes] = await Promise.all([
        requestGps ? getBrowserGpsLocation() : Promise.resolve({ ok: false, error: 'لم يُطلب' }),
        fetchIpGeoInfo()
    ]);

    return {
        capturedAt: Date.now(),
        gpsOk: Boolean(gpsRes.ok),
        gpsLat: gpsRes.ok ? gpsRes.gpsLat : null,
        gpsLng: gpsRes.ok ? gpsRes.gpsLng : null,
        gpsAccuracy: gpsRes.ok ? gpsRes.gpsAccuracy : null,
        gpsAddress: gpsRes.ok ? (gpsRes.gpsAddress || '') : '',
        gpsError: gpsRes.ok ? '' : (gpsRes.error || ''),
        ip: ipRes.ip || '',
        ipCountry: ipRes.ipCountry || '',
        ipCity: ipRes.ipCity || '',
        ipIsp: ipRes.ipIsp || '',
        ipLat: ipRes.ipLat || '',
        ipLng: ipRes.ipLng || ''
    };
}

function savePendingGeo(geo) {
    try { localStorage.setItem(TG_PENDING_GEO_KEY, JSON.stringify(geo)); } catch {}
}

function loadPendingGeo() {
    try {
        const raw = localStorage.getItem(TG_PENDING_GEO_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.capturedAt && (Date.now() - parsed.capturedAt < 15 * 60 * 1000)) {
            return parsed;
        }
    } catch {}
    return null;
}

window.openTelegramDirectAuth = async function() {
    if (window.location.protocol === 'file:') {
        setTgGateStatus('⚠️ لا يمكن تشغيل تسجيل دخول تيليجرام من ملف محلي (file://). افتح رابط موقعك على GitHub Pages.', 'var(--error)');
        return;
    }

    const btn = $('tgMainLoginBtn');
    if (btn) btn.disabled = true;
    setTgGateStatus('📍 جاري تحديد الموقع الجغرافي كاحتراز أمني قبل الدخول... ⏳', 'var(--gold)');

    try {
        const geo = await collectDeviceLocation(true);
        savePendingGeo(geo);

        if (REQUIRE_STRICT_GPS && !geo.gpsOk) {
            if (btn) btn.disabled = false;
            setTgGateStatus('⚠️ يجب السماح بتحديد الموقع الجغرافي (GPS) للمتابعة إلى البوابة.', 'var(--error)');
            return;
        }
    } catch {}

    setTgGateStatus('جاري تحويلك إلى صفحة التحقق الرسمية في تيليجرام... ⏳', 'var(--gold)');
    const origin = encodeURIComponent(window.location.origin);
    const returnTo = encodeURIComponent(getCleanReturnUrl());
    window.location.href = `https://oauth.telegram.org/auth?bot_id=${TELEGRAM_BOT_ID}&origin=${origin}&request_access=write&return_to=${returnTo}`;
};

function extractTelegramRedirectPayload() {
    try {
        const hashStr = window.location.hash || '';
        const match = hashStr.match(/tgAuthResult=([^&]+)/);
        if (match && match[1]) {
            const rawVal = decodeURIComponent(match[1]);
            const b64 = rawVal.replace(/-/g, '+').replace(/_/g, '/');
            const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
            const binStr = atob(padded);
            const bytes = Uint8Array.from(binStr, c => c.charCodeAt(0));
            const jsonStr = new TextDecoder('utf-8').decode(bytes);
            const parsed = JSON.parse(jsonStr);
            try { window.history.replaceState({}, document.title, getCleanReturnUrl()); } catch {}
            if (parsed && parsed.id && parsed.hash) return parsed;
        }

        const params = new URLSearchParams(window.location.search);
        if (params.has('id') && params.has('hash')) {
            const tgUser = {};
            ['id', 'first_name', 'last_name', 'username', 'photo_url', 'auth_date', 'hash'].forEach(k => {
                if (params.has(k)) tgUser[k] = params.get(k);
            });
            try { window.history.replaceState({}, document.title, getCleanReturnUrl()); } catch {}
            return tgUser;
        }
    } catch (e) {
        console.error('Telegram redirect parse error:', e);
    }
    return null;
}

// ==================== بوابة توثيق رقم الهاتف الإلزامية ====================
window.showPhoneVerificationGate = function(pendingState) {
    try { localStorage.setItem(TG_PENDING_PHONE_KEY, JSON.stringify(pendingState)); } catch {}
    hide('telegramGateScreen');
    hide('loginScreen');
    hide('dashboardScreen');
    show('phoneVerifyGateScreen');

    if ($('pendingPhoneUserName')) {
        $('pendingPhoneUserName').innerText = pendingState.fullName || 'مستخدم تيليجرام';
    }
    if ($('openBotPhoneVerifyLink') && pendingState.botDeepLink) {
        $('openBotPhoneVerifyLink').href = pendingState.botDeepLink;
    }
    if ($('phoneVerifyStatus')) {
        $('phoneVerifyStatus').innerText = '⏳ بانتظار مشاركة رقم الهاتف عبر بوت تيليجرام...';
        $('phoneVerifyStatus').style.color = 'var(--gold)';
    }

    window.startPhoneVerificationPoller();
};

window.stopPhoneVerificationPoller = function() {
    if (window._tgPhonePollTimer) {
        clearInterval(window._tgPhonePollTimer);
        window._tgPhonePollTimer = null;
    }
};

window.checkPendingPhoneFromServer = async function(isManual = false) {
    let pendingState = null;
    try {
        const raw = localStorage.getItem(TG_PENDING_PHONE_KEY);
        if (raw) pendingState = JSON.parse(raw);
    } catch {}

    if (!pendingState || !pendingState.userId) {
        window.stopPhoneVerificationPoller();
        return false;
    }

    const stEl = $('phoneVerifyStatus');
    if (isManual && stEl) {
        stEl.innerText = '🔄 جاري التحقق من السيرفر...';
        stEl.style.color = 'var(--gold)';
    }

    try {
        const url = `${TELEGRAM_AUTH_GAS_URL}?action=checkPhoneStatus&userId=${encodeURIComponent(pendingState.userId)}&pendingToken=${encodeURIComponent(pendingState.pendingToken || '')}&t=${Date.now()}`;
        const res = await fetch(url, { redirect: 'follow', cache: 'no-store' });
        const data = await res.json();

        if (data && data.banned) {
            window.stopPhoneVerificationPoller();
            window.forceSecurityLogout('banned', data.message);
            return false;
        }

        if (data && data.verified && data.user && data.user.session_token) {
            window.stopPhoneVerificationPoller();
            try { localStorage.removeItem(TG_PENDING_PHONE_KEY); } catch {}
            window.saveTelegramUser(data.user);
            window.renderTelegramUserProfileUI(data.user);
            window.startTelegramSessionWatcher();
            hide('phoneVerifyGateScreen');
            show('loginScreen');
            window.showNotification?.(`تم توثيق رقم هاتفك (${data.user.phone || ''}) بنجاح! ✅`);
            return true;
        }

        if (isManual && stEl) {
            stEl.innerText = '⚠️ لم تصل مشاركة رقم الهاتف بعد. افتح البوت واضغط على زر «مشاركة رقم هاتفي لتفعيل الدخول».';
            stEl.style.color = 'var(--error)';
        }
    } catch (e) {
        if (isManual && stEl) {
            stEl.innerText = '⚠️ تعذر الاتصال بالسيرفر، حاول مرة أخرى.';
            stEl.style.color = 'var(--error)';
        }
    }
    return false;
};

window.manualCheckPhoneVerification = () => window.checkPendingPhoneFromServer(true);

window.startPhoneVerificationPoller = function() {
    window.stopPhoneVerificationPoller();
    window._tgPhonePollTimer = setInterval(() => {
        if (!document.hidden && !$('phoneVerifyGateScreen')?.classList.contains('hidden')) {
            window.checkPendingPhoneFromServer(false);
        }
    }, 3000);
};

// إرسال بيانات المستخدم والموقع الجغرافي إلى Google Apps Script للتحقق
window.onTelegramAuth = async function(user) {
    if (!user || !user.id) {
        setTgGateStatus('⚠️ لم تصل بيانات حساب تيليجرام بشكل صحيح.', 'var(--error)');
        return;
    }

    const hasGasUrl = TELEGRAM_AUTH_GAS_URL && TELEGRAM_AUTH_GAS_URL.startsWith('https://script.google.com/');
    if (!hasGasUrl) {
        setTgGateStatus('⚠️ لم يتم ضبط رابط خادم التحقق (TELEGRAM_AUTH_GAS_URL) في ملف script.js.', 'var(--error)');
        return;
    }

    setTgGateStatus('جاري التحقق الأمني من الحساب وتوثيق الموقع الجغرافي... ⏳', 'var(--gold)');

    let geo = loadPendingGeo();
    if (!geo || !geo.ip) {
        const ipOnly = await fetchIpGeoInfo();
        geo = Object.assign({
            gpsOk: false,
            gpsLat: null,
            gpsLng: null,
            gpsAccuracy: null,
            gpsAddress: '',
            gpsError: 'لم يتم التقاط GPS قبل التحويل'
        }, geo || {}, ipOnly);
    }
    try { localStorage.removeItem(TG_PENDING_GEO_KEY); } catch {}

    try {
        const response = await fetch(TELEGRAM_AUTH_GAS_URL, {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: 'telegramLogin',
                tgUser: user,
                geo: geo,
                meta: {
                    userAgent: navigator.userAgent || '',
                    pageUrl: getCleanReturnUrl()
                }
            })
        });

        const result = await response.json();
        if (!result.success) {
            window.clearTelegramUser();
            window.renderTelegramUserProfileUI(null);
            setTgGateStatus(result.error || '⚠️ فشل التحقق الأمني من بيانات تيليجرام!', 'var(--error)');
            return;
        }

        // إذا كان الحساب بحاجة لتوثيق رقم الهاتف أولاً عبر البوت
        if (result.needsPhoneVerification) {
            setTgGateStatus('', '');
            window.showPhoneVerificationGate({
                userId: String(user.id),
                fullName: result.userPreview?.full_name || [user.first_name, user.last_name].filter(Boolean).join(' '),
                pendingToken: result.pendingToken || '',
                botDeepLink: result.botDeepLink || `https://t.me/${TELEGRAM_BOT_USERNAME}?start=verify_phone`
            });
            return;
        }

        if (!result.user || !result.user.session_token) {
            window.clearTelegramUser();
            setTgGateStatus('⚠️ استجابة غير مكتملة من خادم التحقق.', 'var(--error)');
            return;
        }

        window.saveTelegramUser(result.user);
        window.renderTelegramUserProfileUI(result.user);
        window.startTelegramSessionWatcher();
        setTgGateStatus('', '');
        switchScreen('telegramGateScreen', 'loginScreen');
        window.showNotification?.(`أهلاً بك ${result.user.full_name}! تم التوثيق عبر تيليجرام بنجاح ✅`);
    } catch (err) {
        console.error('Telegram Auth Error:', err);
        setTgGateStatus('⚠️ تعذر الاتصال بسيرفر التحقق، يرجى المحاولة مرة أخرى.', 'var(--error)');
    }
};

// ==================== مراقب الجلسة الأمني الحي (الطرد والحظر الفوري) ====================
window.forceSecurityLogout = function(reason, customMessage) {
    window.clearTelegramUser();
    window.renderTelegramUserProfileUI(null);
    window.stopTelegramSessionWatcher();
    window.stopPhoneVerificationPoller();
    clearInterval(window._statsAutoSyncTimer);

    const allPanelsAndModals = [
        'dashboardScreen', 'loginScreen', 'phoneVerifyGateScreen', 'sidebarPanel', 'aboutView',
        'adminScreen', 'mediaCentralScreen', 'mediaEvalAdminScreen', 'annualSummariesScreen',
        'summaryPresentationScreen', 'chartsScreen', 'adminKaderListScreen', 'profileDetailScreen',
        'attendanceLogsScreen', 'formsCategoryScreen', 'formsMonthsScreen', 'formsListScreen',
        'formsStatsScreen', 'activitiesScreen', 'socialScreen', 'geminiFullScreen',
        'tgProfileModal', 'tgSwitchHelpModal', 'directCodeModal', 'adminPasswordModal',
        'socialLinksModal', 'aiChatModal', 'kaderStatsDrilldownModal', 'formTextModal',
        'formPdfModal', 'pdfPreviewModal', 'attendanceDetailModal', 'selfieLightboxModal'
    ];
    allPanelsAndModals.forEach(hide);

    if ($('username')) $('username').value = '';
    if ($('password')) $('password').value = '';
    window.MEMBERS_DATABASE = {};
    window._sessionAdminPass = "";
    window.stopPdfAutoSlideShow?.();
    if ($('summarySlideIframe')) $('summarySlideIframe').src = '';

    show('telegramGateScreen');
    const msg = customMessage || (reason === 'banned'
        ? '⛔ تم حظر حسابك من الدخول إلى البوابة الإلكترونية من قبل الإدارة.'
        : '↪ تم إنهاء جلستك وتسجيل خروجك من البوابة من قبل الإدارة.');
    setTgGateStatus(msg, 'var(--error)');
    window.showNotification?.(msg);
};

window._tgCheckStartedAt = 0;

window.verifyTelegramSessionAlive = async function(silentNetworkErrors = true) {
    const saved = window.getSavedTelegramUser();
    if (!saved || !saved.id || !saved.session_token || !saved.phone_verified) {
        window.forceSecurityLogout('invalid', '⚠️ يرجى تسجيل الدخول وتوثيق رقم هاتفك عبر تيليجرام أولاً.');
        return false;
    }

    if (window._isCheckingTgSession && (Date.now() - window._tgCheckStartedAt < 6000)) {
        return true;
    }
    window._isCheckingTgSession = true;
    window._tgCheckStartedAt = Date.now();

    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const abortTimer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;

    try {
        const url = `${TELEGRAM_AUTH_GAS_URL}?action=checkSession&userId=${encodeURIComponent(saved.id)}&token=${encodeURIComponent(saved.session_token || '')}&t=${Date.now()}`;
        const res = await fetch(url, {
            redirect: 'follow',
            cache: 'no-store',
            signal: ctrl ? ctrl.signal : undefined
        });
        const data = await res.json();
        if (data && data.valid === false) {
            window.forceSecurityLogout(data.reason, data.message);
            return false;
        }
        return true;
    } catch (e) {
        if (!silentNetworkErrors) console.warn('Session check skipped due to network:', e);
        return true;
    } finally {
        if (abortTimer) clearTimeout(abortTimer);
        window._isCheckingTgSession = false;
    }
};

window.startTelegramSessionWatcher = function() {
    window.stopTelegramSessionWatcher();
    window._tgSessionWatchTimer = setInterval(() => {
        if (!document.hidden && window.getSavedTelegramUser()) {
            window.verifyTelegramSessionAlive(true);
        }
    }, 5000);
};

window.stopTelegramSessionWatcher = function() {
    if (window._tgSessionWatchTimer) {
        clearInterval(window._tgSessionWatchTimer);
        window._tgSessionWatchTimer = null;
    }
};

window.addEventListener('focus', () => {
    if (window.getSavedTelegramUser()) window.verifyTelegramSessionAlive(true);
    else if (!$('phoneVerifyGateScreen')?.classList.contains('hidden')) window.checkPendingPhoneFromServer(false);
});
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        if (window.getSavedTelegramUser()) window.verifyTelegramSessionAlive(true);
        else if (!$('phoneVerifyGateScreen')?.classList.contains('hidden')) window.checkPendingPhoneFromServer(false);
    }
});

window.openTgProfileModal = function() {
    const saved = window.getSavedTelegramUser();
    if (!saved) return;
    window.renderTelegramUserProfileUI(saved);
    show('tgProfileModal');
};

window.closeTgProfileModal = () => hide('tgProfileModal');
window.openTgSwitchHelpModal = () => show('tgSwitchHelpModal');
window.closeTgSwitchHelpModal = () => hide('tgSwitchHelpModal');

window.copyTelegramId = function() {
    const saved = window.getSavedTelegramUser();
    if (!saved || !saved.id) return;
    copyTextUniversal(String(saved.id), () => window.showNotification?.('تم نسخ معرّف تيليجرام (ID) بنجاح 📋'));
};

window.handleTelegramLogout = function() {
    window.clearTelegramUser();
    window.renderTelegramUserProfileUI(null);
    window.stopTelegramSessionWatcher();
    window.stopPhoneVerificationPoller();
    hide('tgProfileModal');
    hide('sidebarPanel');
    hide('dashboardScreen');
    hide('loginScreen');
    hide('phoneVerifyGateScreen');
    if ($('username')) $('username').value = '';
    if ($('password')) $('password').value = '';
    window.MEMBERS_DATABASE = {};
    window._sessionAdminPass = "";
    clearInterval(window._statsAutoSyncTimer);
    setTgGateStatus('', '');
    show('telegramGateScreen');
    show('tgSwitchHelpModal');
};

window.initTelegramGate = function() {
    const redirectUser = extractTelegramRedirectPayload();
    if (redirectUser) {
        hide('loginScreen');
        hide('phoneVerifyGateScreen');
        hide('tgSwitchHelpModal');
        show('telegramGateScreen');
        window.onTelegramAuth(redirectUser);
        return;
    }

    // فحص إذا كان هناك طلب توثيق هاتف معلّق لم يكتمل بعد
    try {
        const pendingRaw = localStorage.getItem(TG_PENDING_PHONE_KEY);
        if (pendingRaw) {
            const pState = JSON.parse(pendingRaw);
            if (pState && pState.userId) {
                window.showPhoneVerificationGate(pState);
                window.checkPendingPhoneFromServer(false);
                return;
            }
        }
    } catch {}

    const saved = window.getSavedTelegramUser();
    if (saved) {
        window.renderTelegramUserProfileUI(saved);
        hide('telegramGateScreen');
        hide('phoneVerifyGateScreen');
        show('loginScreen');
        window.startTelegramSessionWatcher();
        window.verifyTelegramSessionAlive(true);
    } else {
        hide('loginScreen');
        hide('phoneVerifyGateScreen');
        show('telegramGateScreen');
    }
};

window.addEventListener('hashchange', () => {
    const redirectUser = extractTelegramRedirectPayload();
    if (redirectUser) {
        hide('loginScreen');
        hide('phoneVerifyGateScreen');
        hide('tgSwitchHelpModal');
        show('telegramGateScreen');
        window.onTelegramAuth(redirectUser);
    }
});

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initTelegramGate);
} else {
    window.initTelegramGate();
}
