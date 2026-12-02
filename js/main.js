// Paim Software · comportamento do site

// Número e mensagem padrão do WhatsApp (altere aqui, vale para todos os botões)
const WHATSAPP_NUMBER = '5571988206605';
const WHATSAPP_MESSAGE = 'Olá! Vim pelo site da Paim Software e gostaria de um orçamento.';

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
document.querySelectorAll('.js-whatsapp').forEach((link) => { link.href = whatsappUrl; });

// Navbar: fundo ao rolar
const navbar = document.querySelector('.navbar');
const onScroll = () => navbar.classList.toggle('is-scrolled', window.scrollY > 10);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menu mobile acessível
const toggle = document.querySelector('.navbar__toggle');
const setMenu = (open) => {
  navbar.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
};
toggle.addEventListener('click', () => setMenu(!navbar.classList.contains('is-open')));
document.querySelectorAll('.navbar__nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Ano automático no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Animação suave de entrada dos blocos
if ('IntersectionObserver' in window) {
  const items = document.querySelectorAll('.section__head, .service, .step, .project, .about__photo, .about__text, .contact__inner');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => { el.classList.add('reveal'); observer.observe(el); });
}
