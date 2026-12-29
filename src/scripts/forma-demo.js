const projects = JSON.parse(document.getElementById('forma-project-data').textContent);
const dialog = document.querySelector('.f-project-dialog');
let trigger;
document.querySelectorAll('[data-forma-project]').forEach(button => {
  button.addEventListener('click', () => {
    trigger = button;
    const project = projects[Number(button.dataset.formaProject)];
    document.getElementById('forma-project-title').textContent = project.name;
    document.getElementById('forma-project-type').textContent = project.type;
    document.getElementById('forma-project-description').textContent = project.description;
    dialog.showModal();
    document.body.classList.add('f-project-open');
  });
});
dialog.querySelector('.f-dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('f-project-open');
  trigger?.focus({ preventScroll: true });
});
document.getElementById('forma-project-contact').addEventListener('click', () => {
  dialog.close();
  document.getElementById('contact').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});
document.getElementById('forma-contact').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('.f-form-status').textContent = 'Thank you for exploring FORMA. This is a demo — your message has not been sent.';
});
