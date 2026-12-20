// EDIT THIS EMAIL ADDRESS to receive RSVP messages.
const RSVP_EMAIL = "dinhtri2005@gmail.com";
// Paste your Google Apps Script web app URL here to save every RSVP to Google Sheets (see SETUP-REPORT.md).
// If left empty, the RSVP falls back to opening the guest's email app.
const RSVP_ENDPOINT = "https://script.google.com/macros/s/AKfycbzU9reX6i_YTH3VqwTYbwpHnpVVWylcGGl-BcwSdyKzc9nAI1go7pAKfqcC0uvT3ncl/exec";
const EVENT_START = new Date("2026-12-27T14:30:00+07:00");
const $ = id => document.getElementById(id);

// ---------- Languages (English text lives in index.html; Vietnamese below) ----------
const VI = {
  kicker: "Một chương mới bắt đầu", invited: "Trân trọng kính mời", class: "Khóa 2026",
  title: "Một khoảnh khắc <em>đáng để ăn mừng.</em>", tap: "Chạm vào bất kỳ đâu để mở thiệp mời.", openBtn: "Mở thiệp mời",
  n_story: "Hành trình", n_details: "Buổi lễ", n_gallery: "Kỷ niệm", n_rsvp: "Xác nhận",
  lead: "Chương tiếp theo bắt đầu từ đây", sub: "Mời bạn cùng chung vui", h1: "Lễ <em>Tốt nghiệp</em>",
  uni: "Trường Đại học Giao thông Vận tải TP. Hồ Chí Minh", days: "ngày", hours: "giờ", minutes: "phút",
  cdNote: "nữa là đến Chủ nhật, 27 tháng 12 · 2:30 chiều",
  s_h: "Mỗi cái kết đều mở ra một khởi đầu.",
  s_p1: "Ba năm với những bài học, những đêm thức khuya, những thử thách bất ngờ, tình bạn và kỷ niệm đã đưa mình đến khoảnh khắc này.",
  s_p2: "Khi mình lật sang một chương mới, mình sẽ thật hạnh phúc nếu có bạn ở bên để cùng ăn mừng cột mốc này. Sự ủng hộ của bạn đã là một phần trong hành trình của mình, và dịp này sẽ càng ý nghĩa hơn khi có bạn.",
  s_sign: "Với lòng biết ơn,<br><strong>Trí</strong>",
  quote: "“Chiếc tua mũ này xứng đáng <em>với mọi vất vả.</em>”",
  d_h: "Lưu lại ngày vui", d_p: "Chủ nhật, 27 tháng 12, 2026 · Trường Đại học Giao thông Vận tải TP. Hồ Chí Minh",
  addcal: "Thêm vào lịch", time: "Thời gian", arrive: "Đón khách và gặp gỡ", venue: "Địa điểm",
  addr: "02 Võ Oanh, Thạnh Mỹ Tây, TP. Hồ Chí Minh", maps: "Mở địa điểm trên Maps ↗",
  park_h: "Nơi gửi xe", park_p: "Ba điểm gửi xe gần địa điểm. Bạn hãy thử theo thứ tự này.", dir: "Chỉ đường ↗",
  contact: 'Có thắc mắc? Gọi hoặc nhắn <a href="tel:+84917550673">0917 550 673</a>',
  g_h: "Kỷ niệm lưu giữ", g_p: "Có những khoảnh khắc đáng được ở lại lâu hơn một chút.", photo: "Ảnh của bạn",
  r_h: "Bạn sẽ cùng vui với mình chứ?", r_copy: "Thật ý nghĩa nếu được cùng bạn ăn mừng cột mốc này. Mong bạn phản hồi sớm nhé.",
  r_name: "Tên của bạn", r_att: "Bạn có tham dự không?", yes: "Rất vui được tham dự", no: "Tiếc là mình không thể tham dự",
  r_msg: "Lời nhắn nhỏ (không bắt buộc)", send: "Gửi xác nhận",
  thanks: "Cảm ơn bạn! Ứng dụng email của bạn đã được mở. Chỉ cần bấm gửi để hoàn tất xác nhận.",
  thanks_ok: "Cảm ơn bạn! Phản hồi của bạn đã được ghi nhận. Hẹn gặp bạn nhé!",
  f_p: "Cảm ơn bạn đã là một phần trong câu chuyện của mình", f_h: "Hẹn gặp <em>bạn.</em>", f_s: "Đinh Thành Trí · Khóa 2026",
  ph_name: "Họ và tên đầy đủ", ph_msg: "Để lại lời nhắn cho Trí..."
};
// Strings built by script
const T = {
  en: { opening: "Opening...", today: "Today's the day. See you there!", done: "Thank you for celebrating with me.",
    month: "December 2026", dow: ["S","M","T","W","T","F","S"], calLabel: "December 2026, 27th circled", openAria: "Open the invitation",
    title: "You're Invited | Graduation Celebration", ics: "Trí's Graduation Celebration",
    loc: "University of Transport Ho Chi Minh City, 02 Võ Oanh, Thạnh Mỹ Tây",
    subj: "Graduation RSVP - ", name: "Name", att: "Attendance", msg: "Message", none: "(No message)" },
  vi: { opening: "Đang mở...", today: "Hôm nay là ngày vui. Hẹn gặp bạn!", done: "Cảm ơn bạn đã cùng chung vui với mình.",
    month: "Tháng 12, 2026", dow: ["CN","T2","T3","T4","T5","T6","T7"], calLabel: "Tháng 12 năm 2026, ngày 27 được khoanh tròn", openAria: "Mở thiệp mời",
    title: "Thiệp mời | Lễ tốt nghiệp", ics: "Lễ tốt nghiệp của Trí",
    loc: "Trường Đại học Giao thông Vận tải TP. Hồ Chí Minh, 02 Võ Oanh, Thạnh Mỹ Tây",
    subj: "Xác nhận tham dự lễ tốt nghiệp - ", name: "Tên", att: "Tham dự", msg: "Lời nhắn", none: "(Không có lời nhắn)" }
};
let lang = "en";
if ((navigator.language || "").toLowerCase().startsWith("vi")) lang = "vi";
try { lang = localStorage.getItem("lang") || lang; } catch (e) {}

function buildCalendar() {
  const first = new Date(2026, 11, 1).getDay(); // 0 = Sunday
  let html = `<h3>${T[lang].month}</h3><div class="cal-grid">`;
  T[lang].dow.forEach(d => html += `<span class="dow">${d}</span>`);
  for (let i = 0; i < first; i++) html += "<span></span>";
  for (let d = 1; d <= 31; d++) html += d === 27 ? `<span class="on">${d}</span>` : `<span>${d}</span>`;
  $("cal").innerHTML = html + "</div>";
  $("cal").setAttribute("aria-label", T[lang].calLabel);
}
function setLang(l) {
  lang = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  document.documentElement.lang = l;
  document.title = T[l].title;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    el.innerHTML = l === "en" ? el.dataset.en : VI[el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    if (el.dataset.en === undefined) el.dataset.en = el.placeholder;
    el.placeholder = l === "en" ? el.dataset.en : VI[el.dataset.i18nPh];
  });
  $("opening").setAttribute("aria-label", T[l].openAria);
  buildCalendar();
  tick();
}
document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", e => {
  e.stopPropagation(); // do not open the invitation
  setLang(lang === "en" ? "vi" : "en");
}));

// ---------- Starry backdrop ----------
const stars = $("stars");
for (let i = 0; i < 46; i++) {
  const s = document.createElement("span");
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;--s:${1 + Math.random() * 2.5}px;--d:${2 + Math.random() * 4}s;animation-delay:${-Math.random() * 5}s`;
  stars.appendChild(s);
}

// ---------- Open the invitation (click anywhere, Enter or Space) ----------
const opening = $("opening"), envelope = $("envelope"), mainContent = $("mainContent"), openButton = $("openButton");
let opened = false;
function openInvitation() {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  openButton.disabled = true;
  openButton.removeAttribute("data-i18n");
  openButton.textContent = T[lang].opening;
  setTimeout(() => { opening.style.transition = "opacity .8s ease, transform .8s ease"; opening.style.opacity = "0"; opening.style.transform = "scale(1.04)"; }, 1500);
  setTimeout(() => { opening.style.display = "none"; mainContent.classList.remove("hidden"); window.scrollTo(0, 0); }, 2300);
}
opening.addEventListener("click", openInvitation);
opening.addEventListener("keydown", e => {
  if (e.target !== opening) return; // let the language button work with the keyboard
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openInvitation(); }
});

// ---------- Mobile menu ----------
const navLinks = $("navLinks"), menuToggle = $("menuToggle");
menuToggle.addEventListener("click", () => {
  const show = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", show);
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("show")));

// ---------- Countdown ----------
function tick() {
  const diff = EVENT_START - new Date();
  if (diff <= 0) {
    $("countdown").classList.add("hidden");
    $("cdNote").textContent = diff > -4 * 3600e3 ? T[lang].today : T[lang].done;
    return;
  }
  $("cdD").textContent = Math.floor(diff / 864e5);
  $("cdH").textContent = Math.floor(diff / 36e5) % 24;
  $("cdM").textContent = Math.floor(diff / 6e4) % 60;
}
setInterval(tick, 30000);

// ---------- Add to calendar (.ics download) ----------
$("icsButton").addEventListener("click", () => {
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Graduation Invitation//EN", "BEGIN:VEVENT",
    "UID:graduation-2026-12-27@dinhthanhtri",
    "DTSTAMP:20261201T000000Z",
    "DTSTART;TZID=Asia/Ho_Chi_Minh:20261227T143000",
    "DTEND;TZID=Asia/Ho_Chi_Minh:20261227T163000",
    "SUMMARY:" + T[lang].ics,
    "LOCATION:" + T[lang].loc.replace(/,/g, "\\,"),
    "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  a.download = "graduation-celebration.ics";
  a.click();
  URL.revokeObjectURL(a.href);
});

// ---------- RSVP: saved to Google Sheets (or email as a fallback) ----------
function showThanks(key, en) {
  const el = $("thanks");
  el.dataset.i18n = key; el.dataset.en = en;
  el.classList.remove("hidden");
  // ---------- Photo viewer: click a photo to see it larger ----------
const lb = $("lightbox"), lbImg = lb.querySelector("img");
document.querySelectorAll(".frame img").forEach(img => {
  const show = () => { lbImg.src = img.src; lbImg.alt = img.alt; lb.showModal(); };
  img.tabIndex = 0;
  img.addEventListener("click", show);
  img.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
});
lb.addEventListener("click", () => lb.close());

setLang(lang);
}
$("rsvpForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.currentTarget, d = new FormData(form), t = T[lang];
  const submit = form.querySelector('button[type="submit"]');
  const mailFallback = () => {
    const choice = form.querySelector('input[name="attendance"]:checked');
    const attendance = choice ? choice.nextElementSibling.textContent : "";
    const subject = encodeURIComponent(t.subj + d.get("name"));
    const body = encodeURIComponent(`${t.name}: ${d.get("name")}\n${t.att}: ${attendance}\n${t.msg}: ${d.get("message") || t.none}`);
    window.location.href = `mailto:${RSVP_EMAIL}?subject=${subject}&body=${body}`;
    $("thanks").classList.remove("hidden");
  };
  if (!RSVP_ENDPOINT) return mailFallback();
  submit.disabled = true;
  try {
    await fetch(RSVP_ENDPOINT, { method: "POST", mode: "no-cors",
      body: new URLSearchParams({ name: d.get("name"), attendance: d.get("attendance"), message: d.get("message") || "", lang }) });
    showThanks("thanks_ok", "Thank you! Your RSVP has been received. See you there!");
    form.reset();
  } catch (err) {
    mailFallback();
  }
  submit.disabled = false;
});

setLang(lang);
