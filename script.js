/* CampusConnect: beginner-friendly front-end demo.
   Registrations are stored in localStorage in this browser only. */
const eventData = [
 {id:"e1",title:"Rhythm & Roots: Cultural Fest",category:"Cultural",date:"12 Dec",time:"4:00 PM – 8:00 PM",location:"Main Lawn",image:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80"},
 {id:"e2",title:"CodeSprint: Build the Future",category:"Technology",date:"15 Dec",time:"9:00 AM – 6:00 PM",location:"Innovation Lab",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"},
 {id:"e3",title:"Campus Champions: Sports Meet",category:"Sports",date:"18 Dec",time:"8:00 AM – 3:00 PM",location:"Sports Ground",image:"https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80"},
 {id:"e4",title:"Design Lab: From Idea to Impact",category:"Workshop",date:"20 Dec",time:"11:00 AM – 1:30 PM",location:"Studio 204",image:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80"},
 {id:"e5",title:"AI Unlocked: Student Summit",category:"Technology",date:"22 Dec",time:"10:00 AM – 2:00 PM",location:"Seminar Hall",image:"https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80"},
 {id:"e6",title:"Canvas & Coffee: Art Social",category:"Cultural",date:"27 Dec",time:"2:00 PM – 5:00 PM",location:"Student Commons",image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80"}
];
const STORAGE_KEY = "campusconnect_registrations_v1";
let activeCategory = "All";
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
function getRegistrations() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch (error) { return []; }
}
function saveRegistrations(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch (error) {
    showToast("Could not save data in this browser. Check storage settings.");
    return false;
  }
}
function showToast(message) {
  $("#toastText").textContent = message;
  $("#toast").classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => $("#toast").classList.remove("show"), 3200);
}
function populateEventOptions() {
  const select = $("#eventSelect");
  select.innerHTML = '<option value="">Select an upcoming event</option>';
  eventData.forEach(event => {
    const option = document.createElement("option");
    option.value = event.id;
    option.textContent = event.title + " — " + event.date;
    select.appendChild(option);
  });
}
function openRegister(eventId = "") {
  populateEventOptions();
  $("#eventSelect").value = eventId;
  $("#registerModal").classList.add("open");
  document.body.style.overflow = "hidden";
  window.setTimeout(() => $("#studentName").focus(), 80);
}
function closeRegister() {
  $("#registerModal").classList.remove("open");
  document.body.style.overflow = "";
}
function filterEvents() {
  const query = $("#eventSearch").value.trim().toLowerCase();
  let visibleCount = 0;
  $$(".event-card").forEach(card => {
    const matchesText = card.dataset.title.toLowerCase().includes(query);
    const matchesCategory = activeCategory === "All" || card.dataset.category === activeCategory;
    const visible = matchesText && matchesCategory;
    card.style.display = visible ? "flex" : "none";
    if (visible) visibleCount++;
  });
  $("#eventEmpty").style.display = visibleCount === 0 ? "block" : "none";
}
function renderDashboard() {
  const registrations = getRegistrations();
  const list = $("#registeredList");
  list.innerHTML = "";
  $("#registeredCount").textContent = registrations.length;
  $("#categoryCount").textContent = new Set(registrations.map(reg => {
    const event = eventData.find(item => item.id === reg.eventId);
    return event ? event.category : "";
  }).filter(Boolean)).size;
  if (registrations.length === 0) {
    list.innerHTML = '<div class="dash-empty"><i class="fa-regular fa-calendar-check"></i><h3>Your next adventure starts here</h3><p>You haven’t registered for an event yet. Explore upcoming events and save your spot.</p><a class="btn btn-primary" href="#events" style="margin-top:16px">Explore events <i class="fa-solid fa-arrow-right"></i></a></div>';
    return;
  }
  registrations.slice().reverse().forEach(reg => {
    const event = eventData.find(item => item.id === reg.eventId);
    if (!event) return;
    const item = document.createElement("article");
    item.className = "registered-item";
    const image = document.createElement("img");
    image.className = "registered-thumb"; image.src = event.image; image.alt = ""; image.loading = "lazy";
    const info = document.createElement("div"); info.className = "registered-info";
    const title = document.createElement("h4"); title.textContent = event.title;
    const details = document.createElement("p"); details.textContent = event.date + " · " + event.time;
    const status = document.createElement("span"); status.className = "status"; status.innerHTML = '<i class="fa-solid fa-circle-check"></i> Registered';
    info.append(title, details, status);
    const cancel = document.createElement("button"); cancel.className = "cancel-btn"; cancel.textContent = "Cancel";
    cancel.setAttribute("aria-label", "Cancel registration for " + event.title);
    cancel.addEventListener("click", () => cancelRegistration(reg.eventId));
    item.append(image, info, cancel); list.appendChild(item);
  });
}
function cancelRegistration(eventId) {
  const event = eventData.find(item => item.id === eventId);
  if (!saveRegistrations(getRegistrations().filter(reg => reg.eventId !== eventId))) return;
  renderDashboard();
  showToast("Registration cancelled" + (event ? " for " + event.title : "") + ".");
}
$("#filterList").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  $$(".filter-btn").forEach(item => item.classList.toggle("active", item === button));
  filterEvents();
});
$("#eventSearch").addEventListener("input", filterEvents);
$("#eventGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-register]");
  if (button) openRegister(button.dataset.register);
});
$("#closeModal").addEventListener("click", closeRegister);
$("#registerModal").addEventListener("click", event => {
  if (event.target === $("#registerModal")) closeRegister();
});
document.addEventListener("keydown", event => { if (event.key === "Escape") closeRegister(); });
$("#registerForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("#studentName").value.trim();
  const email = $("#studentEmail").value.trim().toLowerCase();
  const studentId = $("#studentId").value.trim();
  const eventId = $("#eventSelect").value;
  if (!name || !email || !eventId) return;
  const registrations = getRegistrations();
  const alreadyRegistered = registrations.some(reg => reg.eventId === eventId && reg.email === email);
  if (alreadyRegistered) {
    showToast("This email is already registered for that event.");
    return;
  }
  registrations.push({name, email, studentId, eventId, registeredAt: new Date().toISOString()});
  if (!saveRegistrations(registrations)) return;
  const selectedEvent = eventData.find(item => item.id === eventId);
  closeRegister();
  $("#registerForm").reset();
  renderDashboard();
  showToast("You're registered for " + (selectedEvent ? selectedEvent.title : "the event") + "!");
  window.setTimeout(() => $("#dashboard").scrollIntoView({behavior:"smooth"}), 250);
});
const CONTACT_STORAGE_KEY = "campusconnect_contact_messages_v1";
$("#contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const message = {
    name: $("#contactName").value.trim(),
    email: $("#contactEmail").value.trim(),
    subject: $("#contactSubject").value.trim(),
    message: $("#contactMessage").value.trim(),
    sentAt: new Date().toISOString()
  };
  if (!message.name || !message.email || !message.subject || !message.message) return;
  try {
    const savedMessages = JSON.parse(localStorage.getItem(CONTACT_STORAGE_KEY) || "[]");
    savedMessages.push(message);
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(savedMessages));
    $("#contactSuccess").textContent = "Thanks, " + message.name + "! Your message has been saved in this browser demo. No email was sent.";
    $("#contactSuccess").style.display = "block";
    $("#contactForm").reset();
    showToast("Your message was saved in this browser.");
  } catch (error) {
    $("#contactSuccess").textContent = "Your message could not be saved. Please check your browser storage settings.";
    $("#contactSuccess").style.display = "block";
  }
});
$("#menuToggle").addEventListener("click", () => {
  const nav = $("#navLinks");
  const isOpen = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(isOpen));
  $("#menuToggle").innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});
$$(".nav-links a").forEach(link => link.addEventListener("click", () => {
  $("#navLinks").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
  $("#menuToggle").innerHTML = '<i class="fa-solid fa-bars"></i>';
}));

// Hero banner: advances automatically every 3 seconds, with manual dot controls.
(function setupHeroSlider() {
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".slider-dot"));
  const timerBar = document.getElementById("timerBar");
  const count = document.getElementById("sliderCount");
  const slider = document.getElementById("heroSlider");
  if (!slides.length) return;
  const intervalMs = 3000;
  let current = 0;
  let startTime = 0;
  let animationFrame = 0;
  let intervalId = 0;
  let paused = false;
  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-pressed", String(i === current));
    });
    count.innerHTML = String(current + 1).padStart(2, "0") + " <i>/</i> " + String(slides.length).padStart(2, "0");
    startTime = performance.now();
    if (timerBar) timerBar.style.width = "0%";
  }
  function tick(now) {
    if (!paused && timerBar) timerBar.style.width = Math.min(((now - startTime) / intervalMs) * 100, 100) + "%";
    animationFrame = requestAnimationFrame(tick);
  }
  function start() {
    stop();
    paused = false;
    startTime = performance.now();
    intervalId = window.setInterval(() => { if (!paused) showSlide(current + 1); }, intervalMs);
    animationFrame = requestAnimationFrame(tick);
  }
  function stop() {
    if (intervalId) window.clearInterval(intervalId);
    if (animationFrame) cancelAnimationFrame(animationFrame);
  }
  dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); start(); }));
  if (slider) {
    slider.addEventListener("mouseenter", () => { paused = true; });
    slider.addEventListener("mouseleave", () => { paused = false; startTime = performance.now(); });
    slider.addEventListener("focusin", () => { paused = true; });
    slider.addEventListener("focusout", () => { paused = false; startTime = performance.now(); });
  }
  showSlide(0);
  start();
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else start(); });
})();

$("#year").textContent = new Date().getFullYear();
populateEventOptions();
renderDashboard();
filterEvents();
