const events = [
  {
    id: "jis-sports-day",
    title: "JIS Sports Day",
    category: "sports",
    categoryLabel: "Sports",
    icon: "🏆",
    description: "Bring your team spirit. Track, field, and friendly rivalries await.",
    date: "Date to be announced",
    venue: "JIS campus",
    organizer: "Sports Committee",
    status: "Coming soon",
    statusType: "soon",
  },
  {
    id: "gemini-code-jam",
    title: "Gemini Code Jam",
    category: "tech",
    categoryLabel: "Tech & coding",
    icon: "✦",
    description: "Build bold ideas with AI. Create, collaborate, and show what’s possible.",
    date: "Date to be announced",
    venue: "Innovation Lab",
    organizer: "Coding Club",
    status: "Coming soon",
    statusType: "soon",
  },
  {
    id: "campus-hackathon",
    title: "Campus Hackathon",
    category: "tech",
    categoryLabel: "Tech & coding",
    icon: "⌘",
    description: "One challenge. A team of makers. A weekend to bring your idea to life.",
    date: "Date to be announced",
    venue: "Main Auditorium",
    organizer: "Tech Society",
    status: "Coming soon",
    statusType: "soon",
  },
  {
    id: "battle-of-the-bands",
    title: "Battle of the Bands",
    category: "culture",
    categoryLabel: "Culture",
    icon: "♫",
    description: "Turn up the volume and take the stage with your crew.",
    date: "Date to be announced",
    venue: "Open-air Stage",
    organizer: "Cultural Committee",
    status: "Coming soon",
    statusType: "soon",
  },
  {
    id: "intercollege-football",
    title: "Intercollege Football",
    category: "sports",
    categoryLabel: "Sports",
    icon: "⚽",
    description: "Represent your college and bring home the bragging rights.",
    date: "Date to be announced",
    venue: "College Grounds",
    organizer: "Sports Committee",
    status: "Coming soon",
    statusType: "soon",
  },
  {
    id: "design-sprint",
    title: "24-Hour Design Sprint",
    category: "tech",
    categoryLabel: "Tech & coding",
    icon: "✳",
    description: "Turn a real campus challenge into a prototype worth showing off.",
    date: "Date to be announced",
    venue: "Design Studio",
    organizer: "Design Club",
    status: "Coming soon",
    statusType: "soon",
  },
];

const history = [
  { year: "2025", title: "JIS Sports Day", description: "A campus full of color, cheers, and unforgettable finishes.", icon: "🏅" },
  { year: "2025", title: "Code for Tomorrow", description: "Student teams turned big ideas into thoughtful prototypes.", icon: "⌘" },
  { year: "2024", title: "Freshers’ Fest", description: "Music, performances, and the start of new campus traditions.", icon: "♫" },
];

const eventGrid = document.querySelector("#event-grid");
const searchInput = document.querySelector("#event-search");
const resultsLabel = document.querySelector("#results-label");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#registration-dialog");
const registrationForm = document.querySelector("#registration-form");
const themeToggle = document.querySelector(".theme-toggle");
let activeFilter = "all";
let selectedEvent = null;
let toastTimer;

function renderEvents() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = events.filter((event) => {
    const matchesCategory = activeFilter === "all" || event.category === activeFilter;
    const searchable = `${event.title} ${event.categoryLabel} ${event.description} ${event.venue} ${event.organizer}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  document.querySelector("#all-count").textContent = String(events.length);
  resultsLabel.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "event" : "events"}`;
  emptyState.hidden = filtered.length !== 0;
  eventGrid.hidden = filtered.length === 0;
  eventGrid.innerHTML = filtered.map((event, index) => `
    <article class="event-card">
      <div class="event-art ${event.category}" aria-hidden="true">
        <div class="event-art-icon"><span>${event.icon}</span></div>
        <span class="event-number">CC / ${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="event-body">
        <div class="event-meta">
          <span class="category-tag">${event.categoryLabel}</span>
          <span class="status-tag ${event.statusType}">${event.status}</span>
        </div>
        <h3>${event.title}</h3>
        <p class="event-description">${event.description}</p>
        <div class="event-detail-row">
          <span><b>◷</b> ${event.date}</span>
          <span><b>⌖</b> ${event.venue}</span>
        </div>
        <div class="event-footer">
          <span class="event-organizer"><span class="organizer-avatar">${event.organizer.charAt(0)}</span>${event.organizer}</span>
          <button class="register-link" type="button" data-register="${event.id}">Get details <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderHistory() {
  document.querySelector("#history-list").innerHTML = history.map((item) => `
    <article class="history-card">
      <span class="history-icon" aria-hidden="true">${item.icon}</span>
      <div><span class="history-year">${item.year} / CAMPUS MOMENTS</span><h3>${item.title}</h3><p>${item.description}</p></div>
    </article>
  `).join("");
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("campus-circuit-theme", theme);
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.querySelector(".theme-label").textContent = `${isDark ? "Light" : "Dark"} mode`;
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#12131b" : "#fffef9";
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    renderEvents();
  });
});

searchInput.addEventListener("input", renderEvents);
document.querySelector(".reset-filters").addEventListener("click", () => {
  activeFilter = "all";
  searchInput.value = "";
  document.querySelectorAll(".filter-button").forEach((button) => {
    const selected = button.dataset.filter === "all";
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderEvents();
  searchInput.focus();
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-register]");
  if (!button) return;
  selectedEvent = events.find((item) => item.id === button.dataset.register);
  if (!selectedEvent) return;
  document.querySelector("#dialog-event").textContent = selectedEvent.title;
  document.querySelector("#form-message").textContent = "";
  registrationForm.reset();
  dialog.showModal();
  document.querySelector("#participant-name").focus();
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!registrationForm.reportValidity() || !selectedEvent) return;

  const formData = new FormData(registrationForm);
  const registration = {
    eventId: selectedEvent.id,
    eventTitle: selectedEvent.title,
    name: String(formData.get("name")).trim(),
    email: String(formData.get("email")).trim(),
    createdAt: new Date().toISOString(),
  };
  const registrations = JSON.parse(localStorage.getItem("campus-circuit-registrations") || "[]");
  registrations.push(registration);
  localStorage.setItem("campus-circuit-registrations", JSON.stringify(registrations));
  dialog.close();
  showToast(`You’re on the demo list for ${selectedEvent.title}!`);
});

themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mobileMenu.hidden = isOpen;
});
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

const savedTheme = localStorage.getItem("campus-circuit-theme");
setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");
renderEvents();
renderHistory();
