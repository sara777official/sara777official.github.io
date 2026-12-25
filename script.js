const games = [
  { name: "BALAJI", open: "11:20 AM", close: "12:20 PM", result: "580 - 32 - 237", isOpen: false },
  { name: "BOMBAY NIGHT", open: "09:35 PM", close: "11:59 PM", result: "170 - 84 - 167", isOpen: true },
  { name: "CENTRAL BOMBAY", open: "03:00 PM", close: "04:00 PM", result: "*** - ** - ***", isOpen: false },
  { name: "JANTA MORNING", open: "01:00 PM", close: "02:00 PM", result: "*** - ** - ***", isOpen: false },
  { name: "KALYAN", open: "03:45 PM", close: "05:45 PM", result: "*** - ** - ***", isOpen: true },
  { name: "KALYAN MORNING", open: "11:59 AM", close: "12:59 PM", result: "259 - 60 - 118", isOpen: false },
  { name: "KALYAN NIGHT", open: "09:40 PM", close: "11:40 PM", result: "*** - ** - ***", isOpen: true },
  { name: "KARNATAKA DAY", open: "10:00 AM", close: "11:00 AM", result: "679 - 28 - 350", isOpen: false },
  { name: "KARNATAKA NIGHT", open: "06:35 PM", close: "07:35 PM", result: "*** - ** - ***", isOpen: true },
  { name: "MADHUR DAY", open: "01:30 PM", close: "02:30 PM", result: "144 - 96 - 222", isOpen: false },
  { name: "MADHUR MORNING", open: "11:30 AM", close: "12:30 PM", result: "477 - 81 - 579", isOpen: false },
  { name: "MADHUR NIGHT", open: "08:30 PM", close: "10:30 PM", result: "*** - ** - ***", isOpen: true },
  { name: "MADHURI", open: "11:45 AM", close: "12:45 PM", result: "234 - 99 - 289", isOpen: false },
  { name: "MADHURI NIGHT", open: "06:45 PM", close: "07:45 PM", result: "*** - ** - ***", isOpen: true },
  { name: "MAIN BAZAR", open: "10:00 PM", close: "11:59 PM", result: "500 - 57 - 115", isOpen: true },
  { name: "MAIN BAZAR DAY", open: "03:35 PM", close: "05:35 PM", result: "*** - ** - ***", isOpen: true },
  { name: "MILAN DAY", open: "03:05 PM", close: "05:05 PM", result: "*** - ** - ***", isOpen: true },
  { name: "MILAN MORNING", open: "10:30 AM", close: "11:30 AM", result: "248 - 44 - 590", isOpen: false },
  { name: "MILAN NIGHT", open: "09:05 PM", close: "11:05 PM", result: "*** - ** - ***", isOpen: true },
  { name: "OLD MAIN MUMBAI", open: "09:35 PM", close: "11:35 PM", result: "239 - 41 - 290", isOpen: true },
  { name: "OLD MUMBAI", open: "09:45 PM", close: "11:30 PM", result: "589 - 29 - 225", isOpen: true },
  { name: "PADMAVATHI", open: "11:40 AM", close: "12:40 PM", result: "148 - 37 - 557", isOpen: false },
  { name: "PADMAVATHI NIGHT", open: "07:45 PM", close: "08:45 PM", result: "*** - ** - ***", isOpen: true },
  { name: "PRABHAT", open: "01:25 PM", close: "03:05 PM", result: "270 - 94 - 167", isOpen: false },
  { name: "RAJDHANI DAY", open: "03:15 PM", close: "05:15 PM", result: "*** - ** - ***", isOpen: true },
  { name: "RAJDHANI NIGHT", open: "09:35 PM", close: "11:45 PM", result: "240 - 61 - 669", isOpen: true },
  { name: "RATAN KHATRI", open: "09:40 PM", close: "11:40 PM", result: "146 - 15 - 230", isOpen: true },
  { name: "SRIDEVI", open: "11:35 AM", close: "12:35 PM", result: "490 - 37 - 890", isOpen: false },
  { name: "SRIDEVI MORNING", open: "10:10 AM", close: "11:10 AM", result: "135 - 94 - 400", isOpen: false },
  { name: "SRIDEVI NIGHT", open: "07:15 PM", close: "08:15 PM", result: "*** - ** - ***", isOpen: true },
  { name: "SUPREME DAY", open: "03:35 PM", close: "05:35 PM", result: "*** - ** - ***", isOpen: true },
  { name: "SUPREME NIGHT", open: "08:45 PM", close: "10:45 PM", result: "*** - ** - ***", isOpen: true },
  { name: "TIME BAZAR", open: "01:05 PM", close: "02:05 PM", result: "290 - 14 - 130", isOpen: false },
  { name: "TIME BAZAR DAY", open: "02:45 PM", close: "04:45 PM", result: "*** - ** - ***", isOpen: true },
  { name: "TIME BAZAR MORNING", open: "11:10 AM", close: "12:10 PM", result: "*** - ** - ***", isOpen: false },
  { name: "WORLI MUMBAI", open: "09:15 PM", close: "11:10 PM", result: "*** - ** - ***", isOpen: true },
  { name: "WORLI MUMBAI DAY", open: "01:30 PM", close: "02:30 PM", result: "348 - 55 - 456", isOpen: false }
];

const gamesGrid = document.getElementById("gamesGrid");
if (gamesGrid) {
  gamesGrid.innerHTML = games
    .map(
      (g) => `
      <div class="game-card">
        <h3>${g.name}</h3>
        <div class="game-times">
          <span>${g.open}</span>
          <span>${g.close}</span>
        </div>
        <div class="game-result-row">
          <span class="game-result">${g.result}</span>
          <span class="status-badge ${g.isOpen ? "status-open" : "status-close"}">
            ${g.isOpen ? "Market is open now" : "Market is close now"}
          </span>
        </div>
        <div class="game-actions">
          <a href="#timetable" class="btn-outline-primary btn-sm">Jodi Chart</a>
          <a href="#timetable" class="btn-outline-primary btn-sm">Pana Chart</a>
        </div>
      </div>`
    )
    .join("");
}

// Mobile Navbar Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isActive = item.classList.contains("active");
    document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("active"));
    if (!isActive) {
      item.classList.add("active");
    }
  });
});

// Scroll to Top
const scrollTopBtn = document.getElementById("scrollTopBtn");
if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  });
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
