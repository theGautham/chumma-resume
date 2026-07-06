document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Theme Toggle (Dark Mode / Light Mode)
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Helper to update theme toggle icon
  const updateToggleIcon = (isDark) => {
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = isDark 
        ? '<i data-lucide="sun"></i>' 
        : '<i data-lucide="moon"></i>';
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    }
  };

  // Check local storage for theme preference
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    updateToggleIcon(true);
  } else {
    updateToggleIcon(false);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateToggleIcon(isDark);
    });
  }

  // Intersection Observer for scroll-triggered fade-in animations
  const fadeElements = document.querySelectorAll('.fade-in');
  const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, appearOptions);

  fadeElements.forEach(el => {
    appearOnScroll.observe(el);
  });

  // Smooth scrolling for navigation links with offsets
  const navLinks = document.querySelectorAll('.nav-bar a');
  navLinks.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const offsetPosition = targetElement.offsetTop - 80; // height of sticky nav + spacing
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Active Link Highlighting on Scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120; // offset adjustment
      const sectionId = current.getAttribute('id');
      const activeLink = document.querySelector(`.nav-bar a[href*=${sectionId}]`);

      if (activeLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          activeLink.classList.add('active');
          // Style modification for active class
          activeLink.style.backgroundColor = 'var(--accent-light)';
          activeLink.style.color = 'var(--accent)';
        } else {
          activeLink.classList.remove('active');
          activeLink.style.backgroundColor = '';
          activeLink.style.color = '';
        }
      }
    });
  });
});
