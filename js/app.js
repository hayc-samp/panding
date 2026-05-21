
    // ── Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
 
    // ── Scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
 
    // ── Form validation & toast
    function submitForm() {
      const nome  = document.getElementById('f-nome').value.trim();
      const tel   = document.getElementById('f-tel').value.trim();
      const email = document.getElementById('f-email').value.trim();
      const proc  = document.getElementById('f-proc').value;
 
      if (!nome || !tel || !email || !proc) {
        alert('Por favor, preencha os campos obrigatórios: nome, telefone, e-mail e procedimento.');
        return;
      }
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email)) { alert('Insira um e-mail válido.'); return; }
 
      showToast();
      document.getElementById('booking-form').querySelectorAll('input, select, textarea')
        .forEach(el => el.value = '');
    }
 
    function showToast() {
      const toast = document.getElementById('toast');
      toast.style.display = 'block';
      toast.style.animation = 'none';
      void toast.offsetWidth;
      setTimeout(() => { toast.style.display = 'none'; }, 4000);
    }
 
    // ── Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
      let cur = '';
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) cur = s.getAttribute('id');
      });
      document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
      });
    });
    