// Mobile Menu Toggle
var navEl = document.querySelector('nav'), bg = document.getElementById('burger');
if (bg) {
  bg.addEventListener('click', function() {
    var o = navEl.classList.toggle('open');
    bg.setAttribute('aria-expanded', o);
  });
}

// Dropdown Toggle (Mobile)
var dropdown = document.getElementById('dropdown');
var dropdownLink = dropdown ? dropdown.querySelector('a.dd') : null;
if (dropdownLink) {
  dropdownLink.addEventListener('click', function(e) {
    if (window.innerWidth <= 900) {
      e.preventDefault();
      dropdown.classList.toggle('open');
    }
  });
}

window.addEventListener('resize', function() {
  if (window.innerWidth > 900 && navEl) {
    navEl.classList.remove('open');
    if (bg) bg.setAttribute('aria-expanded', false);
    if (dropdown) dropdown.classList.remove('open');
  }
});

// Contact Form Handler
var cf = document.getElementById('contactForm');
if (cf) {
  cf.addEventListener('submit', function(e) {
    e.preventDefault();
    this.reset();
    alert('Thank you for your message! We will get back to you soon.');
  });
}

// Logo Marquee Setup
var LOGOS = ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png'];
document.querySelectorAll('.strip').forEach(function(s) {
  var t = s.querySelector('.track'), n = LOGOS.length || 8, h = '';
  for (var r = 0; r < 2; r++) {
    for (var i = 0; i < n; i++) {
      h += '<div class="logo-item">' + (LOGOS[i] ? '<img src="' + LOGOS[i] + '" alt="Logo ' + (i + 1) + '" loading="lazy">' : '') + '</div>';
    }
  }
  if(t) t.innerHTML = h;
  
  var prev = s.querySelector('.arrow.prev');
  var next = s.querySelector('.arrow.next');
  if (prev) prev.addEventListener('click', function() { if(t) t.style.animationDirection = 'reverse'; });
  if (next) next.addEventListener('click', function() { if(t) t.style.animationDirection = 'normal'; });
});

// Hero Slider
var sl = document.getElementById('slides');
if (sl) {
  var dots = document.querySelectorAll('#dots i'), cur = 1, tm;
  function go(n) {
    cur = (n + dots.length) % dots.length;
    sl.style.transform = 'translateX(-' + cur * 100 + '%)';
    dots.forEach(function(d, i) { d.classList.toggle('on', i === cur); });
  }
  function auto() {
    clearInterval(tm);
    tm = setInterval(function() { go(cur + 1); }, 8000);
  }
  dots.forEach(function(d, i) {
    d.style.cursor = 'pointer';
    d.addEventListener('click', function() { go(i); auto(); });
  });
  var sx = null;
  sl.addEventListener('touchstart', function(e) { sx = e.touches[0].clientX; }, { passive: true });
  sl.addEventListener('touchend', function(e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); auto(); }
    sx = null;
  });
  sl.style.transition = 'none'; go(cur); sl.offsetWidth; sl.style.transition = ''; auto();
}

// FAB Toggle Logic
var fabMain = document.getElementById('fabMain');
var fabContainer = document.querySelector('.fab-container');
var fabIcon = fabMain ? fabMain.querySelector('i') : null;

if (fabMain && fabContainer && fabIcon) {
  fabMain.addEventListener('click', function() {
    fabContainer.classList.toggle('active');
    if (fabContainer.classList.contains('active')) {
      fabIcon.classList.remove('fa-share-alt');
      fabIcon.classList.add('fa-times');
    } else {
      fabIcon.classList.remove('fa-times');
      fabIcon.classList.add('fa-share-alt');
    }
  });

  document.addEventListener('click', function(e) {
    if (!fabContainer.contains(e.target) && fabContainer.classList.contains('active')) {
      fabContainer.classList.remove('active');
      fabIcon.classList.remove('fa-times');
      fabIcon.classList.add('fa-share-alt');
    }
  });
}