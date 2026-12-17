// Configure this URL after the Supabase/API endpoint is created and secured.
const LEADS_API_URL = "";
const form = document.querySelector("#energy-form");
const pages = [...document.querySelectorAll(".form-page")];
const progress = document.querySelector(".progress-track span");
const pageLabel = document.querySelector(".form-progress span:last-child");
const feedback = document.querySelector("#form-feedback");
let currentPage = 0;
document.querySelector("#year").textContent = new Date().getFullYear();

function showPage(index) {
  currentPage = index;
  pages.forEach((page, i) => page.classList.toggle("active", i === index));
  progress.style.width = index === 0 ? "50%" : "100%";
  pageLabel.textContent = index === 0 ? "01 — 02" : "02 — 02";
  feedback.textContent = "";
}
function validatePage(page) {
  const required = [...page.querySelectorAll("[required]")];
  for (const field of required) {
    if (field.type === "radio") {
      if (!page.querySelector('input[name="' + field.name + '"]:checked')) {
        feedback.textContent = "Επίλεξε τον τύπο παροχής για να συνεχίσεις.";
        return false;
      }
    } else if (!field.checkValidity()) {
      field.reportValidity();
      return false;
    }
  }
  return true;
}
document.querySelector("#next-step").addEventListener("click", () => {
  if (validatePage(pages[0])) showPage(1);
});
document.querySelector("#back-step").addEventListener("click", () => showPage(0));
form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!validatePage(pages[1])) return;
  if (!LEADS_API_URL) {
    feedback.textContent = "Η φόρμα είναι έτοιμη, αλλά η ασφαλής καταχώριση δεν έχει ενεργοποιηθεί ακόμη. Επικοινώνησε μαζί μας στο info@elaiva.site ή δοκίμασε ξανά αργότερα.";
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "Αποστολή...";
  const data = Object.fromEntries(new FormData(form).entries());
  data.consent = document.querySelector("#consent").checked;
  data.source = "ELåiVA Energy Check";
  try {
    const response = await fetch(LEADS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error("Request failed");
    form.innerHTML = '<div class="success-state"><div class="step-icon">✓</div><h3>Το αίτημά σου καταχωρήθηκε.</h3><p>Σε ευχαριστούμε για το ενδιαφέρον σου. Η ομάδα της ELåiVA θα επικοινωνήσει μαζί σου.</p></div>';
  } catch (error) {
    feedback.textContent = "Δεν ήταν δυνατή η αποστολή αυτή τη στιγμή. Δοκίμασε ξανά αργότερα ή στείλε μας email στο info@elaiva.site.";
    submit.disabled = false;
    submit.innerHTML = 'Υποβολή αιτήματος <span>↗</span>';
  }
});
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-header nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));