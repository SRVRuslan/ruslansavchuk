import { demoProjects } from '../data/demo-projects.js';
const DEVICES = {
  desktop: { minWidth: 1024 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 390, height: 844 },
};

export function createDemoPreview() {
  const dialog = document.getElementById('demo-dialog');
  let trigger;
  let activeProject;
  let dictionary;
  const demoUrl = () => new URL(import.meta.env.DEV && activeProject.localPath ? activeProject.localPath : activeProject.url, window.location.origin).href;
  const updateTitle = () => {
    if (!activeProject || !dictionary) return;
    document.getElementById('demo-title').textContent = activeProject.name;
    frame.title = dictionary.demoFrameTitle.replace('{name}', activeProject.name);
  };
  const stage = document.getElementById('demo-stage');
  const device = document.getElementById('demo-device');
  const frame = document.getElementById('demo-frame');
  const loading = document.getElementById('demo-loading');
  const error = document.getElementById('demo-error');
  const buttons = [...dialog.querySelectorAll('[data-demo-device]')];
  let activeDevice = 'desktop';
  let timeout;
  let resizeFrame;

  function fitPreview() {
    if (!dialog.open) return;
    const preset = DEVICES[activeDevice];
    const space = getComputedStyle(stage);
    const availableWidth = Math.max(1, Math.floor(stage.clientWidth - parseFloat(space.paddingLeft) - parseFloat(space.paddingRight)));
    const availableHeight = Math.max(1, Math.floor(stage.clientHeight - parseFloat(space.paddingTop) - parseFloat(space.paddingBottom)));
    let width, height, scale;
    if (activeDevice === 'desktop') {
      // Use the available window at native scale; retain a desktop layout on small screens.
      width = Math.max(preset.minWidth, availableWidth);
      scale = Math.min(1, availableWidth / width);
      height = Math.max(1, Math.floor(availableHeight / scale));
    } else {
      ({ width, height } = preset);
      scale = Math.min(1, availableWidth / width, availableHeight / height);
    }
    document.getElementById('demo-dimensions').textContent = `${width} × ${height}`;
    // Change the iframe's actual viewport so its own responsive breakpoints run.
    frame.width = String(width);
    frame.height = String(height);
    frame.style.width = `${width}px`;
    frame.style.height = `${height}px`;
    frame.style.transform = `scale(${scale})`;
    device.style.width = `${width * scale}px`;
    device.style.height = `${height * scale}px`;
  }

  function selectDevice(name) {
    if (!Object.hasOwn(DEVICES, name)) return;
    activeDevice = name;
    device.dataset.device = name;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.demoDevice === name)));
    fitPreview();
  }

  function showError() {
    if (!dialog.open) return;
    clearTimeout(timeout);
    loading.hidden = true;
    error.hidden = false;
    stage.setAttribute('aria-busy', 'false');
  }

  function loadDemo() {
    clearTimeout(timeout);
    loading.hidden = false;
    error.hidden = true;
    stage.setAttribute('aria-busy', 'true');
    // Load the demo only after an explicit click; development uses the local source.
    frame.src = demoUrl();
    timeout = setTimeout(showError, 20000);
  }

  frame.addEventListener('load', () => {
    if (!dialog.open || !frame.hasAttribute('src')) return;
    clearTimeout(timeout);
    loading.hidden = true;
    error.hidden = true;
    stage.setAttribute('aria-busy', 'false');
  });
  frame.addEventListener('error', showError);
  document.addEventListener('securitypolicyviolation', event => {
    if (activeProject && event.effectiveDirective === 'frame-src' && event.blockedURI.startsWith(new URL(demoUrl()).origin)) showError();
  });

  document.addEventListener('click', event => {
    const control = event.target instanceof Element ? event.target.closest('[data-demo]') : null;
    if (!control || !Object.hasOwn(demoProjects, control.dataset.demo) || dialog.open) return;
    event.preventDefault();
    trigger = control;
    activeProject = demoProjects[control.dataset.demo];
    updateTitle();
    dialog.showModal();
    document.body.classList.add('modal-open');
    selectDevice('desktop');
    loadDemo();
  });
  buttons.forEach(button => button.addEventListener('click', () => selectDevice(button.dataset.demoDevice)));
  document.getElementById('demo-close').addEventListener('click', () => dialog.close());
  document.getElementById('demo-reload').addEventListener('click', loadDemo);
  document.getElementById('demo-retry').addEventListener('click', loadDemo);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    clearTimeout(timeout);
    cancelAnimationFrame(resizeFrame);
    frame.removeAttribute('src');
    loading.hidden = true;
    error.hidden = true;
    stage.setAttribute('aria-busy', 'false');
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open');
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
  });
  new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(fitPreview);
  }).observe(stage);

  return {
    updateLanguage(nextDictionary) {
      dictionary = nextDictionary;
      updateTitle();
    },
  };
}
