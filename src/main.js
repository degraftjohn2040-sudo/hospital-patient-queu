import "./style.css";

const $ = (selector) => document.querySelector(selector);
const key = "patientpath-directory";
const demo = [
  { id: 1, name: "Olivia Bennett", dob: "1988-04-12", phone: "(555) 014-7281", email: "olivia.bennett@example.test", type: "Established", lastVisit: "May 14, 2025", nextVisit: "May 28, 2025", provider: "Dr. Ava Patel", note: "Annual wellness check. Follow-up scheduled." },
  { id: 2, name: "Liam Carter", dob: "1976-09-03", phone: "(555) 014-2390", email: "liam.carter@example.test", type: "Established", lastVisit: "May 12, 2025", nextVisit: "Jun 03, 2025", provider: "Dr. Marcus Lee", note: "Routine follow-up appointment." },
  { id: 3, name: "Sophia Martinez", dob: "1995-11-24", phone: "(555) 014-8754", email: "sophia.martinez@example.test", type: "New patient", lastVisit: "May 10, 2025", nextVisit: "—", provider: "Dr. Ava Patel", note: "New patient intake completed." },
  { id: 4, name: "Noah Thompson", dob: "2001-02-16", phone: "(555) 014-4412", email: "noah.thompson@example.test", type: "Established", lastVisit: "May 08, 2025", nextVisit: "May 30, 2025", provider: "Dr. Marcus Lee", note: "Check-in requested in three weeks." },
  { id: 5, name: "Isabella Reed", dob: "1969-07-31", phone: "(555) 014-9088", email: "isabella.reed@example.test", type: "Established", lastVisit: "May 06, 2025", nextVisit: "Jun 12, 2025", provider: "Dr. Ava Patel", note: "Follow-up to review care plan." },
  { id: 6, name: "Ethan Brooks", dob: "1982-12-08", phone: "(555) 014-6610", email: "ethan.brooks@example.test", type: "Established", lastVisit: "May 02, 2025", nextVisit: "—", provider: "Dr. Marcus Lee", note: "No upcoming appointment." },
];
function load() { try { return JSON.parse(localStorage.getItem(key)) ?? demo; } catch { return demo; } }
let patients = load();
let query = "";
let selected = null;
let filter = "All patients";
const app = $("#app");
const initials = (name) => name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
function save() { localStorage.setItem(key, JSON.stringify(patients)); }
function age(dob) { const date = new Date(`${dob}T00:00:00`); const today = new Date(); let years = today.getFullYear() - date.getFullYear(); if (today < new Date(today.getFullYear(), date.getMonth(), date.getDate())) years--; return years; }
function visiblePatients() {
  return patients.filter((p) => `${p.name} ${p.phone} ${p.email} ${p.provider}`.toLowerCase().includes(query) && (filter === "All patients" || p.type === filter));
}
function render() {
  const shown = visiblePatients();
  const next = patients.filter((p) => p.nextVisit !== "—").length;
  app.innerHTML = `
    <aside class="sidebar"><a class="brand" href="#"><span class="brand-mark">+</span><span><b>patient<span>path</span></b><small>CARE, CLEARLY.</small></span></a><div class="side-label">CARE TEAM</div>
      <nav><a class="nav-item" href="#overview"><span>◫</span>Overview</a><a class="nav-item active" href="#patients"><span>♙</span>Patients <i>${patients.length}</i></a><a class="nav-item" href="#appointments"><span>▦</span>Appointments</a><a class="nav-item" href="#care-plans"><span>♡</span>Care plans</a></nav>
      <div class="sidebar-bottom"><div class="support-card"><div class="support-icon">✦</div><b>Here to help</b><p>Need a hand? Our support team is just a message away.</p><a href="mailto:support@patientpath.example">Get in touch →</a></div><div class="profile"><div class="profile-avatar">AP</div><span><b>Dr. Ava Patel</b><small>Primary care</small></span><button aria-label="Profile menu">···</button></div></div>
    </aside><main class="main"><header class="topbar"><button class="mobile-menu" aria-label="Toggle menu">☰</button><div class="breadcrumbs">Care team <span>/</span> <b>Patients</b></div><div class="top-actions"><button class="help-button">? <span>Help</span></button><button class="notification" aria-label="Notifications">♧<i></i></button><div class="top-avatar">AP</div></div></header>
      <div class="content"><div class="page-header"><div><div class="eyebrow">YOUR PRACTICE</div><h1>Patients</h1><p>Keep patient information organized and care moving forward.</p></div><button id="add-patient" class="primary-button"><span>＋</span> Add patient</button></div>
        <section class="summary-row"><div class="summary"><span class="summary-icon lavender">♙</span><div><small>TOTAL PATIENTS</small><b>${patients.length}</b></div><span class="summary-note">in your directory</span></div><div class="summary"><span class="summary-icon green">▦</span><div><small>UPCOMING VISITS</small><b>${next}</b></div><span class="summary-note">appointments scheduled</span></div><div class="summary"><span class="summary-icon amber">✳</span><div><small>NEW PATIENTS</small><b>${patients.filter((p) => p.type === "New patient").length}</b></div><span class="summary-note">recently registered</span></div></section>
        <section class="directory"><div class="directory-heading"><div><h2>Patient directory</h2><p>Search and select a patient to view their profile.</p></div><button class="export-button" id="export">↧ <span>Export list</span></button></div><div class="directory-tools"><label class="search"><span>⌕</span><input id="search" placeholder="Search by name, phone, or email..." value="${escapeHtml(query)}"></label><button class="filter-button" id="filter-menu">☷ <span>${filter}</span>⌄</button><button class="sort-button" id="sort">⇅ <span>Recently added</span></button></div>
          <div class="table-scroll"><table><thead><tr><th>PATIENT</th><th>DATE OF BIRTH</th><th>PHONE NUMBER</th><th>LAST VISIT</th><th>NEXT APPOINTMENT</th><th>TYPE</th><th></th></tr></thead><tbody>${shown.map((p) => `<tr data-patient="${p.id}" class="${selected === p.id ? "row-selected" : ""}"><td><div class="patient-cell"><div class="patient-avatar color-${p.id % 5}">${escapeHtml(initials(p.name))}</div><div><b>${escapeHtml(p.name)}</b><small>${escapeHtml(p.email)}</small></div></div></td><td>${formatDate(p.dob)} <small class="age">(${age(p.dob)})</small></td><td>${escapeHtml(p.phone)}</td><td class="muted">${escapeHtml(p.lastVisit)}</td><td>${p.nextVisit === "—" ? '<span class="muted">—</span>' : `<span class="next-visit"><i></i>${escapeHtml(p.nextVisit)}</span>`}</td><td><span class="type-pill ${p.type === "New patient" ? "new" : ""}">${escapeHtml(p.type)}</span></td><td><button class="row-more" aria-label="More actions" data-id="${p.id}">···</button></td></tr>`).join("") || '<tr><td colspan="7" class="empty">No patient records match this search.</td></tr>'}</tbody></table></div>
          <div class="directory-footer"><span>Showing <b>${shown.length}</b> of <b>${patients.length}</b> patients</span><div><button disabled>← Previous</button><button class="page-number">1</button><button disabled>Next →</button></div></div></section>
        <div class="privacy-note"><span>ⓘ</span> Patient records are stored on this device only. This demo is not designed for real patient data.</div>
      </div></main><aside class="detail-panel ${selected ? "visible" : ""}" id="detail-panel">${selected ? detailMarkup(patients.find((p) => p.id === selected)) : ""}</aside>
      <dialog id="patient-modal"><form id="patient-form"><button type="button" class="close-modal">×</button><div class="modal-mark">＋</div><div class="eyebrow">PATIENT DIRECTORY</div><h2>Register a patient</h2><p>Enter basic contact details to create a local record.</p><label>Full name<input name="name" required maxlength="70" placeholder="e.g. Jamie Parker"></label><div class="form-row"><label>Date of birth<input name="dob" type="date" required max="${new Date().toISOString().slice(0, 10)}"></label><label>Phone number<input name="phone" required maxlength="22" placeholder="(555) 555-0100"></label></div><label>Email address<input name="email" type="email" maxlength="100" placeholder="name@example.test"></label><label>Primary provider<select name="provider"><option>Dr. Ava Patel</option><option>Dr. Marcus Lee</option></select></label><button class="primary-button submit">Save patient <span>→</span></button></form></dialog><div class="toast" id="toast"></div>`;
  bind();
}
function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
}
function detailMarkup(patient) {
  if (!patient) return "";
  return `<button class="detail-close" aria-label="Close patient profile">×</button><div class="detail-eyebrow">PATIENT PROFILE</div><div class="detail-avatar color-${patient.id % 5}">${escapeHtml(initials(patient.name))}</div><h2>${escapeHtml(patient.name)}</h2><span class="type-pill ${patient.type === "New patient" ? "new" : ""}">${escapeHtml(patient.type)}</span><div class="detail-actions"><button id="appointment-action">＋ Schedule visit</button><button id="edit-note">✎ Add note</button></div><div class="detail-section"><h3>Contact information</h3><div class="detail-field"><small>PHONE</small><b>${escapeHtml(patient.phone)}</b></div><div class="detail-field"><small>EMAIL</small><b>${escapeHtml(patient.email)}</b></div><div class="detail-field"><small>DATE OF BIRTH · AGE</small><b>${formatDate(patient.dob)} · ${age(patient.dob)} years</b></div></div><div class="detail-section"><h3>Care team</h3><div class="provider"><div class="provider-avatar">DR</div><div><b>${escapeHtml(patient.provider)}</b><small>Primary care provider</small></div></div></div><div class="detail-section"><h3>Appointments</h3><div class="appointment-detail"><span>Last visit</span><b>${escapeHtml(patient.lastVisit)}</b></div><div class="appointment-detail"><span>Next appointment</span><b>${escapeHtml(patient.nextVisit)}</b></div></div><div class="detail-section note-section"><h3>Care note</h3><p>${escapeHtml(patient.note)}</p></div><div class="local-badge">▣ &nbsp; Saved locally on this device</div>`;
}
function bind() {
  $("#add-patient").addEventListener("click", () => $("#patient-modal").showModal());
  $(".close-modal").addEventListener("click", () => $("#patient-modal").close());
  $("#patient-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const patient = { id: Date.now(), name: data.get("name").trim(), dob: data.get("dob"), phone: data.get("phone").trim(), email: data.get("email").trim() || "Not provided", type: "New patient", lastVisit: "—", nextVisit: "—", provider: data.get("provider"), note: "Patient record created." };
    patients.unshift(patient); selected = patient.id; save(); render(); $("#patient-modal").close(); notify("Patient profile added.");
  });
  $("#search").addEventListener("input", (event) => { query = event.target.value.toLowerCase(); const cursor = event.target.selectionStart; render(); $("#search").focus(); $("#search").setSelectionRange(cursor, cursor); });
  document.querySelectorAll("[data-patient]").forEach((row) => row.addEventListener("click", () => { selected = Number(row.dataset.patient); render(); }));
  $(".detail-close")?.addEventListener("click", () => { selected = null; render(); });
  $("#appointment-action")?.addEventListener("click", () => schedule());
  $("#edit-note")?.addEventListener("click", () => editNote());
  document.querySelectorAll(".row-more").forEach((button) => button.addEventListener("click", (event) => { event.stopPropagation(); selected = Number(button.dataset.id); render(); }));
  $("#filter-menu").addEventListener("click", () => {
    filter = filter === "All patients" ? "New patient" : filter === "New patient" ? "Established" : "All patients";
    render();
  });
  $("#sort").addEventListener("click", () => { patients.reverse(); save(); render(); notify("Patient list order updated."); });
  $("#export").addEventListener("click", exportCsv);
  $(".mobile-menu").addEventListener("click", () => $(".sidebar").classList.toggle("open"));
  document.querySelectorAll(".nav-item:not(.active)").forEach((link) => link.addEventListener("click", (event) => { event.preventDefault(); notify("This workspace is coming soon."); }));
}
function schedule() {
  const date = prompt("Enter an appointment date (for example, Jun 20, 2025):");
  if (!date?.trim()) return;
  const patient = patients.find((p) => p.id === selected);
  patient.nextVisit = date.trim(); save(); render(); notify("Appointment saved to the patient profile.");
}
function editNote() {
  const patient = patients.find((p) => p.id === selected);
  const note = prompt("Update the local care note:", patient.note);
  if (note === null) return;
  patient.note = note.trim() || "No care note added.";
  save(); render(); notify("Care note updated.");
}
function exportCsv() {
  const headings = ["Name", "Date of birth", "Phone", "Email", "Provider", "Type", "Next appointment"];
  const rows = [headings, ...visiblePatients().map((p) => [p.name, p.dob, p.phone, p.email, p.provider, p.type, p.nextVisit])];
  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  link.download = "patient-directory.csv";
  link.click(); URL.revokeObjectURL(link.href); notify("Patient list exported.");
}
function notify(message) { const node = $("#toast"); node.textContent = message; node.classList.add("show"); clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => node.classList.remove("show"), 2500); }
render();

