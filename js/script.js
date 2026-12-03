// =================================================================
// This file makes the page interactive. You usually won't need to
// change anything here. It does four small jobs:
//   1. Opens/closes the menu on phones
//   2. Moves the before/after sliders
//   3. Handles the DEMO booking form (nothing is sent anywhere)
//   4. Puts the current year in the footer
// =================================================================

// ---------- 1. Phone menu ----------
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

// Close the menu after tapping a link
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// ---------- 2. Before/after sliders ----------
document.querySelectorAll('.compare-frame').forEach((frame) => {
  const slider = frame.querySelector('.compare-slider');
  const update = () => frame.style.setProperty('--position', slider.value + '%');
  slider.addEventListener('input', update);
  update();
});

// ---------- 3. Booking form (DEMO ONLY) ----------
// This form does NOT send data to any server or email.
// It only checks the boxes are filled in and shows a thank-you message.
// To make it work for real later, you could use a form service
// (for example Formspree or Netlify Forms) — see README.md.
const form = document.getElementById('booking-form');
const message = form.querySelector('.form-message');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the browser from sending the form anywhere

  let allFilled = true;
  form.querySelectorAll('[required]').forEach((field) => {
    const empty = field.value.trim() === '';
    field.classList.toggle('invalid', empty);
    if (empty) allFilled = false;
  });

  if (!allFilled) {
    message.textContent = 'Please fill in the highlighted boxes.';
    message.className = 'form-message error';
    return;
  }

  const name = form.elements.name.value.trim();
  message.textContent = `Thanks, ${name}! This is a demo, so no request was sent — but on a real site we'd be in touch soon.`;
  message.className = 'form-message success';
  form.reset();
});

// Don't let people pick a date in the past
const dateInput = form.elements.date;
dateInput.min = new Date().toISOString().split('T')[0];

// ---------- 4. Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();
