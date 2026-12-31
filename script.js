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
            window.savePortalLoginSession?.();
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
    window.clearPortalLoginSession?.();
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
        window.trainingChartInstance = new Chart($('train