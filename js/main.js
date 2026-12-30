const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-course]').forEach(link => {
  link.addEventListener('click', () => {
    const courseSelect = document.getElementById('course');
    const courseName = link.dataset.course;
    const matchingOption = [...courseSelect.options].find(option => option.text === courseName);
    if (matchingOption) courseSelect.value = matchingOption.value || matchingOption.text;
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const name = document.getElementById('name').value.trim();
  const status = document.getElementById('formStatus');
  status.textContent = `Thank you, ${name}! Your details are valid. This demo form does not send data to a server.`;
  form.reset();
});
