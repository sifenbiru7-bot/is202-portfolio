// Contact form: GitHub Pages cannot process forms, so open a pre-filled email draft.
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = (id) => document.getElementById(id).value.trim();
    const subject = encodeURIComponent(value('subject'));
    const body = encodeURIComponent(value('message') + '\n\nFrom: ' + value('name'));
    window.location.href = `mailto:birusifen7@gmail.com?subject=${subject}&body=${body}`;
  });
}
