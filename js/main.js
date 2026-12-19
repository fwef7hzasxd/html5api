
const PAGES = ['home', 'canvas', 'worker'];

function pageFromHash() {
  const match = location.hash.match(/^#\/(\w+)$/);
  return PAGES.includes(match && match[1]) ? match[1] : 'home';
}

function render(page) {
  for (const p of PAGES) {
    document.getElementById('page-' + p).hidden = p !== page;
  }
  document.querySelectorAll('.nav nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.page === page);
  });
}

function navigate(page, replace = false) {
  if (replace) {
    history.replaceState({ page }, '', '#/' + page);
  } else {
    history.pushState({ page }, '', '#/' + page);
  }
  render(page);
}

document.querySelectorAll('.nav nav a').forEach((a) => {
  a.addEventListener('click', (event) => {
    event.preventDefault();
    navigate(a.dataset.page);
  });
});

document.getElementById('btn-back').addEventListener('click', () => history.back());
document.getElementById('btn-forward').addEventListener('click', () => history.forward());

window.addEventListener('popstate', (event) => {
  render((event.state && event.state.page) || pageFromHash());
});

let toastTimer = null;
function showToast(message, isError = false) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.toggle('error', isError);
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

navigate(pageFromHash(), true);