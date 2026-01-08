// Fade IN al cargar la página
document.addEventListener('DOMContentLoaded', function () {
  document.body.style.opacity = '1';
});

// Fade OUT al cambiar de página
var links = document.querySelectorAll('a');

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener('click', function (e) {
    var href = this.getAttribute('href');

    // Ignorar enlaces vacíos o anclas
    if (!href || href.indexOf('#') === 0) return;

    // Ignorar externos, mail, tel
    if (href.indexOf('http') === 0 || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;

    // Ignorar nueva pestaña o descargas
    if (this.getAttribute('target') === '_blank' || this.hasAttribute('download')) return;

    // Evitar animar si ya estamos en esa página
    var current = window.location.pathname.split('/').pop();
    if (current === '') current = 'index.html';
    if (href === current) return;

    e.preventDefault();
    document.body.style.opacity = '0';

    setTimeout(function () {
      window.location.href = href;
    }, 900);
  });
}

// Horarios: animación ligada al scroll
(function () {
  var section = document.querySelector('.schedule-full');
  var content = document.querySelector('.schedule-content');
  if (!section || !content) return;

  function onScroll() {
    var rect = section.getBoundingClientRect();
    var windowH = window.innerHeight || document.documentElement.clientHeight;

    var start = windowH * 0.9;
    var end = windowH * 0.3;

    if (rect.top > start) {
      section.style.setProperty('--slide', '100%');
      content.style.opacity = 0;
      content.style.transform = 'translateX(40px)';
      return;
    }

    var progress = (start - rect.top) / (start - end);
    progress = Math.min(Math.max(progress, 0), 1);

    var translateX = 100 - (progress * 100);
    section.style.setProperty('--slide', translateX + '%');

    content.style.opacity = progress;
    content.style.transform = 'translateX(' + (40 - progress * 40) + 'px)';
  }

  window.addEventListener('scroll', onScroll);
  window.addEventListener('resize', onScroll);
  onScroll();
})();

// Reveal on scroll
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.15 });

  for (var i = 0; i < items.length; i++) io.observe(items[i]);
})();

// Acordeón minimal
(function () {
  var btns = document.querySelectorAll('.acc-btn');
  if (!btns.length) return;

  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', function () {
      var panel = this.nextElementSibling;
      var isOpen = panel.style.maxHeight && panel.style.maxHeight !== "0px";

      // cerrar todos
      for (var j = 0; j < btns.length; j++) {
        var p = btns[j].nextElementSibling;
        p.style.maxHeight = null;
        p.style.opacity = 0;
      }

      // abrir el actual si estaba cerrado
      if (!isOpen) {
        panel.style.maxHeight = panel.scrollHeight + "px";
        panel.style.opacity = 1;
      }
    });
  }
})();

// carousel
(function () {
  var slides = document.querySelectorAll('.carousel img');
  if (!slides.length) return;

  var index = 0;
  slides[index].classList.add('active');

  setInterval(function () {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
  }, 3500); // cambia cada 3,5s
})();

