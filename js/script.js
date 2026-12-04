"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const navLinks = [...document.querySelectorAll(".nav-link")];
const backToTop = document.querySelector(".floating-top");
const modal = document.querySelector("#site-modal");
const modalTitle = document.querySelector("#modal-title");
const modalBody = document.querySelector("#modal-body");

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  primaryNav.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  primaryNav.classList.toggle("is-open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (!primaryNav.contains(event.target) && !menuToggle.contains(event.target)) {
    closeMenu();
  }
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const activeId = entry.target.id;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

function updateBackToTop() {
  backToTop.classList.toggle("is-visible", window.scrollY > 500);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const profiles = {
  "Jordan Lee": "Sample profile: Strength and conditioning. Replace this description with an approved introduction, training approach, and verified qualifications supplied by the FITZONE team.",
  "Alex Morgan": "Sample profile: Movement and fitness. Replace this description with an approved introduction, training approach, and verified qualifications supplied by the FITZONE team.",
  "Casey Rivera": "Sample profile: Personal training. Replace this description with an approved introduction, training approach, and verified qualifications supplied by the FITZONE team."
};

const programDetails = {
  "Muscle Building": "A resistance-training approach focused on learning good movement, choosing appropriate loads, and progressing at a sustainable pace. Ask the team about current coaching options.",
  "Cardio Fitness": "Build a cardio routine around the activities and pace that suit you. The gym team can help you explore available equipment and program options.",
  "Functional Training": "Practice movement and strength exercises in a supportive setting. Ask about current group sessions or individual guidance.",
  "Beginner Training": "New to the gym? Start with a friendly introduction to the space, basic equipment, and a simple routine that feels manageable.",
  "Weight Loss Training": "Explore sustainable movement and fitness options that can support your personal goals. For nutrition or medical advice, consult a qualified health professional.",
  "Strength Training": "Practice foundational strength movements and develop a routine suited to your experience and goals, with guidance available from the FITZONE team.",
  "Personal Training": "Ask about one-to-one training support, availability, and options for working toward your individual fitness goals.",
  "All Fitness Programs": "FITZONE offers sample program categories including weight loss, strength training, cardio, functional movement, beginner sessions, and personal training. Contact the gym to confirm which programs are currently available."
};

const articles = {
  "Start with a routine you can repeat": "Begin with a schedule that fits your real life. Pick a few realistic training days, keep your first sessions simple, and adjust as you learn what feels sustainable. Consistency matters more than a perfect plan.",
  "Keep your recovery in the picture": "Recovery is part of a balanced routine. Make time for rest, drink water, and choose a varied diet that works for you. If you have health concerns or need individual nutrition advice, consult a qualified health professional.",
  "Make your first visit feel easier": "Before you arrive, think about what you want to ask and what you hope to try. Start with equipment you understand, request an orientation if available, and remember that everyone is learning at their own pace."
};

function openModal(title, content) {
  modalTitle.textContent = title;
  modalBody.replaceChildren();
  if (typeof content === "string") {
    const paragraph = document.createElement("p");
    paragraph.textContent = content;
    modalBody.append(paragraph);
  } else {
    modalBody.append(content);
  }
  modal.showModal();
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function buildInquiryForm(item) {
  const wrapper = document.createElement("div");
  const description = document.createElement("p");
  description.textContent = "Leave your details and the FITZONE team can follow up. This demo form does not send or store your information.";
  wrapper.append(description);

  const form = document.createElement("form");
  form.className = "inquiry-form";
  form.noValidate = true;
  form.innerHTML = `
    <label>Full name<input name="name" type="text" autocomplete="name" required minlength="2" placeholder="Your name" /></label>
    <label>Email address<input name="email" type="email" autocomplete="email" required placeholder="you@example.com" /></label>
    <label>Phone number<input name="phone" type="tel" autocomplete="tel" required minlength="7" placeholder="Your phone number" /></label>
    <label>Interested in<select name="interest" required><option value="${escapeAttribute(item)}">${escapeHTML(item)}</option><option>Basic membership</option><option>Premium membership</option><option>Elite membership</option><option>Arrange a visit</option></select></label>
    <button class="button button-lime button-full" type="submit">Validate inquiry <span aria-hidden="true">↗</span></button>
    <p class="inquiry-feedback" role="status" aria-live="polite"></p>
  `;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = form.querySelector(".inquiry-feedback");
    if (!form.checkValidity()) {
      form.reportValidity();
      feedback.textContent = "Please complete each field with valid information.";
      return;
    }
    feedback.textContent = "Your details passed local validation but were not sent. Connect an email service or backend to receive inquiries.";
  });
  wrapper.append(form);
  return wrapper;
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function escapeAttribute(value) {
  return escapeHTML(value);
}

document.querySelectorAll(".modal-trigger").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    const type = trigger.dataset.modal;
    const item = trigger.dataset.item || "FITZONE";

    if (type === "membership") {
      openModal(`Ask about ${item}`, buildInquiryForm(item));
      return;
    }
    if (type === "trainer") {
      openModal(item, profiles[item] || "Sample trainer profile. Replace with approved information from the FITZONE team.");
      return;
    }
    if (type === "article") {
      openModal(item, articles[item] || "More FITZONE tips will be added here.");
      return;
    }
    if (type === "program") {
      openModal(item, programDetails[item] || "Contact the FITZONE team to learn more about this program and confirm current availability.");
      return;
    }
    if (type === "legal") {
      openModal(item, `${item} content is a placeholder. Add reviewed business policies before publishing this website.`);
    }
  });
});

modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});
modal.addEventListener("close", () => document.body.classList.remove("modal-open"));

const contactForm = document.querySelector("#contact-form");
const contactFeedback = document.querySelector("#contact-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    contactFeedback.textContent = "Please complete all fields with valid information before submitting.";
    contactFeedback.className = "form-notice is-error";
    return;
  }
  contactFeedback.textContent = "Your details passed local validation, but this demo did not send or store your message. Connect an email service or backend to receive inquiries.";
  contactFeedback.className = "form-notice is-success";
});
