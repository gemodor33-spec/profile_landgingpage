document.addEventListener('DOMContentLoaded', () => {

  // --- 1. HEADER SCROLL EFFECT ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 2. MOBILE MENU HAMBURGER ---
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // --- 3. ACTIVE NAV LINK ON SCROLL & REVEAL ANIMATIONS ---
  const sections = document.querySelectorAll('section');
  const revealElements = document.querySelectorAll('.reveal');

  // Active Link Observer
  const activeLinkOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -20% 0px'
  };

  const activeLinkObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, activeLinkOptions);

  sections.forEach(section => {
    activeLinkObserver.observe(section);
  });

  // Scroll Reveal Observer
  const revealOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once animated, no need to observe again
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // --- 4. KAKAO TALK EXAMPLE LINK REMINDER ---
  // If the user clicks on the default example link, we politely remind them to replace it.
  const kakaoLinks = document.querySelectorAll('a[href*="sExampleLink"]');
  kakaoLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Create a stylish custom modal or toast
      const toast = document.createElement('div');
      toast.style.position = 'fixed';
      toast.style.bottom = '100px';
      toast.style.left = '50%';
      toast.style.transform = 'translateX(-50%)';
      toast.style.backgroundColor = '#0f172a';
      toast.style.color = '#f8fafc';
      toast.style.padding = '1.2rem 2rem';
      toast.style.borderRadius = '16px';
      toast.style.border = '1.5px solid #00e5ff';
      toast.style.boxShadow = '0 10px 30px rgba(0, 229, 255, 0.2)';
      toast.style.zIndex = '10001';
      toast.style.fontFamily = 'Noto Sans KR, sans-serif';
      toast.style.fontSize = '0.95rem';
      toast.style.textAlign = 'center';
      toast.style.lineHeight = '1.5';
      toast.style.maxWidth = '90%';
      
      toast.innerHTML = `
        <div style="font-weight: 700; color: #00e5ff; margin-bottom: 0.5rem; font-size: 1.1rem;">🔔 링크 연동 안내</div>
        현재 연결된 카카오톡 링크는 <strong>예시 링크</strong>입니다.<br>
        실제 강사님의 카카오톡 오픈채팅방 URL을 확보하신 후,<br>
        <code>index.html</code> 파일 내의 <code>sExampleLink</code> 주소를 강사님의 오픈채팅방 링크로 수정해 주세요!
      `;
      
      document.body.appendChild(toast);
      
      // Auto remove after 5 seconds
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
          toast.remove();
        }, 500);
      }, 5000);
    });
  });
});
