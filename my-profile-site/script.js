(function () {
  'use strict';

  var root = document.documentElement;
  var header = document.getElementById('site-header');

  /* ---------- 다크모드 토글 ---------- */
  var themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', function () {
    var isDark = root.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  /* ---------- 모바일 메뉴 ---------- */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var iconOpen = document.getElementById('icon-open');
  var iconClose = document.getElementById('icon-close');

  function setMenu(open) {
    mobileMenu.classList.toggle('hidden', !open);
    iconOpen.classList.toggle('hidden', open);
    iconClose.classList.toggle('hidden', !open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  menuToggle.addEventListener('click', function () {
    setMenu(mobileMenu.classList.contains('hidden'));
  });

  // 모바일 링크 클릭 시 메뉴 닫기
  document.querySelectorAll('[data-mobile-link]').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenu(false);
    });
  });

  /* ---------- 스크롤 시 헤더 배경 ---------- */
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 스크롤 등장 애니메이션 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 스킬 막대 애니메이션 ---------- */
  var skillBars = document.querySelectorAll('.skill-bar');
  if ('IntersectionObserver' in window) {
    var skillObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var bar = entry.target;
          bar.style.width = bar.dataset.level + '%';
          obs.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });
    skillBars.forEach(function (bar) { skillObserver.observe(bar); });
  } else {
    skillBars.forEach(function (bar) { bar.style.width = bar.dataset.level + '%'; });
  }

  /* ---------- 네비게이션 활성화 (scrollspy) ---------- */
  var navLinks = document.querySelectorAll('[data-nav]');
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var section = document.getElementById(id);
    if (section) sections.push({ id: id, el: section });
  });

  function setActive(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
    });
  }

  if ('IntersectionObserver' in window) {
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spyObserver.observe(s.el); });
  }

  /* ---------- 연락처 복사 ---------- */
  var copyBtn = document.getElementById('copy-btn');
  var copyFeedback = document.getElementById('copy-feedback');
  var contactId = document.getElementById('contact-id').textContent.trim();

  copyBtn.addEventListener('click', function () {
    function showFeedback() {
      copyFeedback.classList.remove('opacity-0');
      setTimeout(function () { copyFeedback.classList.add('opacity-0'); }, 1800);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(contactId).then(showFeedback).catch(function () {});
    } else {
      // 로컬 file:// 등 보안 컨텍스트가 아닐 때 대체 방법
      var temp = document.createElement('textarea');
      temp.value = contactId;
      temp.setAttribute('readonly', '');
      temp.style.position = 'absolute';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      try { document.execCommand('copy'); showFeedback(); } catch (e) { /* 무시 */ }
      document.body.removeChild(temp);
    }
  });

  /* ---------- 푸터 연도 ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
