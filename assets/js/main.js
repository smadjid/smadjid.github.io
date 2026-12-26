// Toggle visibility function (kept for compatibility)
function toggleVisibility(id) {
  var el = document.getElementById(id);
  if (el) {
    if (el.style.display === 'none') {
      el.style.display = 'block';
    } else {
      el.style.display = 'none';
    }
  }
}

function toggle_visibility(block_id) {
  toggleVisibility(block_id);
}

var navToggle = document.querySelector('.nav__toggle');
var navLinks = document.getElementById('primary-navigation');

if (navToggle && navLinks) {
  function closeNavigation() {
    navLinks.classList.remove('nav__links--open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
  }

  navToggle.addEventListener('click', function () {
    var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navLinks.classList.toggle('nav__links--open', !isOpen);
  });

  navLinks.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      closeNavigation();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeNavigation();
    }
  });
}
