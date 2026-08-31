document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.getElementById('menu-toggle');
const navClose = document.getElementById('nav-close');
const navOverlay = document.getElementById('nav-overlay');

function openNav() {
  navOverlay.classList.add('open');
  menuToggle.setAttribute('aria-expanded', 'true');
}
function closeNav() {
  navOverlay.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  navOverlay.classList.contains('open') ? closeNav() : openNav();
});
navClose.addEventListener('click', closeNav);
navOverlay.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeNav);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeNav();
});

const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (form.action.includes('YOUR_FORM_ID')) {
    note.textContent = "Form isn't set up yet — see the setup instructions to connect it to your email.";
    return;
  }

  submitBtn.disabled = true;
  note.textContent = 'Sending...';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      note.textContent = "Thanks! Your request has been sent — we'll be in touch soon.";
      form.reset();
    } else {
      note.textContent = "Something went wrong sending your request — please call instead.";
    }
  } catch (err) {
    note.textContent = "Something went wrong sending your request — please call instead.";
  } finally {
    submitBtn.disabled = false;
  }
});
