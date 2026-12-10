const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-navigation');
const header = document.querySelector('[data-header]');

function setMenu(open, restoreFocus = false) {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.menu-label').textContent = open ? 'Fechar' : 'Menu';
  navigation.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
  if (open) navigation.querySelector('a')?.focus();
  if (restoreFocus) menuButton.focus();
}

menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
navigation?.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (menuButton?.getAttribute('aria-expanded') !== 'true') return;
  if (event.key === 'Escape') setMenu(false, true);
  if (event.key !== 'Tab') return;
  const links = [...navigation.querySelectorAll('a')];
  const first = links[0];
  const last = links.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    menuButton.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    menuButton.focus();
  } else if (event.shiftKey && document.activeElement === menuButton) {
    event.preventDefault();
    last?.focus();
  }
});
window.matchMedia('(min-width: 761px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

const progress = document.querySelector('[data-reading-progress]');
const articleBody = document.querySelector('[data-article-body]');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopViewport = window.matchMedia('(min-width: 761px)');
const heroImage = document.querySelector('.hero-image');
const hero = document.querySelector('.home-hero');
const revealTargets = [...document.querySelectorAll([
  '.section-heading', '.credentials-grid > div', '.about-copy',
  '.architecture-figure', '.area-card', '.article-card', '.story-grid > div',
  '.team-card', '.service-aside', '.service-main > *', '.related-inner > *',
  '.cta-inner > *', '.article-aside', '.article-body > *',
  '.contact-information > *', '.contact-form-wrap', '.footer-grid > *',
].join(','))];
let revealObserver;

function configureMotion() {
  revealObserver?.disconnect();
  document.documentElement.classList.remove('motion-enabled');
  for (const target of revealTargets) {
    target.classList.remove('scroll-reveal', 'is-visible');
    target.style.removeProperty('--reveal-delay');
  }
  if (heroImage) heroImage.style.removeProperty('--hero-offset');
  if (motionPreference.matches || !('IntersectionObserver' in window)) return;

  revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  for (const target of revealTargets) {
    const siblings = [...target.parentElement.children];
    const delay = Math.min(siblings.indexOf(target), 2) * 85;
    target.style.setProperty('--reveal-delay', `${delay}ms`);
    target.classList.add('scroll-reveal');
    if (target.getBoundingClientRect().bottom < 0) {
      target.classList.add('is-visible');
    } else {
      revealObserver.observe(target);
    }
  }
  document.documentElement.classList.add('motion-enabled');
}
configureMotion();
motionPreference.addEventListener('change', configureMotion);
document.addEventListener('focusin', event => {
  const target = event.target.closest('.scroll-reveal');
  if (target) {
    target.classList.add('is-visible');
    revealObserver?.unobserve(target);
  }
});

let scrollScheduled = false;
function updateScroll() {
  header?.classList.toggle('is-scrolled', window.scrollY > 10);
  if (heroImage && hero && desktopViewport.matches && !motionPreference.matches) {
    const distance = Math.min(window.scrollY, hero.offsetHeight);
    heroImage.style.setProperty('--hero-offset', `${Math.round(distance * 0.12)}px`);
  }
  if (progress && articleBody) {
    const start = articleBody.getBoundingClientRect().top + window.scrollY - 140;
    const total = Math.max(1, articleBody.offsetHeight - window.innerHeight + 200);
    const fraction = Math.max(0, Math.min(1, (window.scrollY - start) / total));
    progress.style.transform = `scaleX(${fraction})`;
  }
  scrollScheduled = false;
}
window.addEventListener('scroll', () => {
  if (scrollScheduled) return;
  scrollScheduled = true;
  requestAnimationFrame(updateScroll);
}, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();

const searchInput = document.querySelector('[data-search-input]');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const articleCards = [...document.querySelectorAll('[data-category]')];
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
let activeFilter = 'all';
function filterArticles() {
  const term = normalize(searchInput?.value.trim() || '');
  let count = 0;
  for (const card of articleCards) {
    const categoryMatches = activeFilter === 'all' || card.dataset.category === activeFilter;
    const searchMatches = normalize(card.dataset.search || '').includes(term);
    card.hidden = !categoryMatches || !searchMatches;
    if (!card.hidden) count += 1;
  }
  const emptyState = document.querySelector('[data-empty-state]');
  const status = document.querySelector('[data-search-status]');
  if (emptyState) emptyState.hidden = count > 0;
  if (status) status.textContent = `${count} ${count === 1 ? 'artigo encontrado' : 'artigos encontrados'}.`;
}
for (const button of filterButtons) {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    filterArticles();
  });
}
searchInput?.addEventListener('input', filterArticles);
document.querySelector('[data-clear-filters]')?.addEventListener('click', () => {
  activeFilter = 'all';
  searchInput.value = '';
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === 'all')));
  filterArticles();
  searchInput.focus();
});

document.querySelector('[data-share]')?.addEventListener('click', async () => {
  const status = document.querySelector('[data-share-status]');
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      status.textContent = 'Link copiado.';
    }
  } catch (error) {
    if (error.name !== 'AbortError') status.textContent = 'Copie o endereço desta página para compartilhar.';
  }
});

const form = document.querySelector('[data-contact-form]');
const dialog = document.querySelector('[data-message-dialog]');
const dialogClose = document.querySelector('[data-dialog-close]');
const preview = document.querySelector('[data-message-preview]');
const formStatus = document.querySelector('[data-form-status]');
const copyStatus = document.querySelector('[data-copy-status]');
document.querySelector('[data-form-fields]')?.removeAttribute('disabled');

function closeDialog() {
  dialog?.close();
}
dialogClose?.addEventListener('click', closeDialog);
dialog?.addEventListener('close', () => document.body.classList.remove('dialog-open'));
dialog?.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeDialog();
});
document.querySelector('[data-copy-message]')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(preview.textContent);
    copyStatus.textContent = 'Mensagem copiada.';
  } catch {
    copyStatus.textContent = 'Selecione o texto da prévia para copiar a mensagem.';
  }
});

form?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  if (data.get('website')) return;
  const payload = { name: String(data.get('name')).trim(), email: String(data.get('email')).trim(), message: String(data.get('message')).trim() };
  if (payload.name.length < 2 || payload.message.length < 10) {
    formStatus.dataset.state = 'error';
    formStatus.textContent = 'Informe seu nome e descreva a demanda com pelo menos 10 caracteres.';
    return;
  }
  const endpoint = form.dataset.endpoint;
  const email = form.dataset.email;
  if (!endpoint && !email) {
    preview.textContent = `Nome: ${payload.name}\nE-mail: ${payload.email}\n\n${payload.message}`;
    copyStatus.textContent = '';
    dialog.showModal();
    document.body.classList.add('dialog-open');
    return;
  }
  if (!endpoint) {
    const subject = encodeURIComponent(`Contato pelo site de ${payload.name}`);
    const body = encodeURIComponent(`Nome: ${payload.name}\nE-mail: ${payload.email}\n\n${payload.message}`);
    window.location.href = `mailto:${encodeURIComponent(email)}?subject=${subject}&body=${body}`;
    formStatus.textContent = 'Seu aplicativo de e-mail será aberto com a mensagem. Confirme o envio por ele.';
    formStatus.dataset.state = 'info';
    return;
  }
  const button = form.querySelector('[type="submit"]');
  if (button.disabled) return;
  button.disabled = true;
  formStatus.dataset.state = 'info';
  formStatus.textContent = 'Enviando mensagem…';
  try {
    const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error('Falha no envio');
    formStatus.dataset.state = 'success';
    formStatus.textContent = 'Mensagem enviada. O escritório responderá pelo e-mail informado.';
    form.reset();
  } catch {
    formStatus.dataset.state = 'error';
    formStatus.textContent = 'O envio não foi confirmado. Seus dados foram mantidos. Tente novamente ou utilize os canais de contato do escritório.';
  } finally {
    button.disabled = false;
  }
});
