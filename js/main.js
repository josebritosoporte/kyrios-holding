/* ============================================
   KYRIOS HOLDING - FUNCIONALIDADES
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  // Inicializar todas las funcionalidades
  initNavbar();
  initSmoothScroll();
  initScrollAnimations();
  initContactForm();
  initCounters();
});

/* ---------- NAVEGACIÓN ---------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    // Agregar clase scrolled cuando se hace scroll
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Ocultar/mostrar navbar en scroll
    if (currentScroll > lastScroll && currentScroll > 100) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
  });
}

/* ---------- SCROLL SUAVE ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const navbarHeight = document.getElementById('navbar').offsetHeight;
        const targetPosition = targetElement.offsetTop - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ---------- ANIMACIONES AL SCROLL ---------- */
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observar elementos para animar
  const animateElements = document.querySelectorAll(
    '.division-card, .service-card, .process-step, .about-badge, .contact-method'
  );
  
  animateElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(el);
  });
  
  // Agregar clase CSS para elementos visibles
  const style = document.createElement('style');
  style.textContent = `
    .animate-visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
}

/* ---------- CONTADORES ANIMADOS ---------- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  const observerOptions = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = counter.textContent;
        animateCounter(counter, target);
        observer.unobserve(counter);
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
  // Extraer número y sufijo
  const numericValue = parseInt(target.replace(/\D/g, ''));
  const suffix = target.replace(/[0-9]/g, '');
  const duration = 2000;
  const step = numericValue / (duration / 16);
  let current = 0;
  
  const timer = setInterval(() => {
    current += step;
    if (current >= numericValue) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + suffix;
    }
  }, 16);
}

/* ---------- FORMULARIO DE CONTACTO ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener datos del formulario
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validar campos requeridos
    if (!data.nombre || !data.email || !data.mensaje) {
      showNotification('Por favor completa todos los campos requeridos.', 'error');
      return;
    }
    
    // Simular envío (aquí iría la llamada al backend)
    showNotification('Mensaje enviado correctamente. Te contactaremos pronto.', 'success');
    form.reset();
  });
  
  // Validación en tiempo real
  const inputs = form.querySelectorAll('input, textarea, select');
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });
  });
}

function validateField(field) {
  const value = field.value.trim();
  let isValid = true;
  
  // Remover clases anteriores
  field.classList.remove('error', 'valid');
  
  // Validar según tipo
  if (field.hasAttribute('required') && !value) {
    isValid = false;
  }
  
  if (field.type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    isValid = emailRegex.test(value);
  }
  
  // Aplicar clase según validación
  if (value) {
    field.classList.add(isValid ? 'valid' : 'error');
  }
  
  return isValid;
}

/* ---------- NOTIFICACIONES ---------- */
function showNotification(message, type = 'info') {
  // Remover notificaciones anteriores
  const existing = document.querySelector('.kyrios-notification');
  if (existing) existing.remove();
  
  // Crear notificación
  const notification = document.createElement('div');
  notification.className = `kyrios-notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
      <span>${message}</span>
    </div>
  `;
  
  // Estilos
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 16px 24px;
    background: ${type === 'success' ? 'rgba(45,156,123,0.95)' : type === 'error' ? 'rgba(220,53,69,0.95)' : 'rgba(212,168,83,0.95)'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    z-index: 10000;
    transform: translateX(120%);
    transition: transform 0.4s ease;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.1);
  `;
  
  document.body.appendChild(notification);
  
  // Animar entrada
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Auto-cerrar
  setTimeout(() => {
    notification.style.transform = 'translateX(120%)';
    setTimeout(() => notification.remove(), 400);
  }, 4000);
}

/* ---------- EFECTOS PARALLAX ---------- */
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.hero-glow, .hero-grid');
  
  parallaxElements.forEach(el => {
    const speed = el.classList.contains('hero-glow') ? 0.3 : 0.1;
    el.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

/* ---------- EFECTO TYPING PARA HERO ---------- */
function initTypingEffect() {
  const textElement = document.querySelector('.hero-title .line-2');
  if (!textElement) return;
  
  const text = textElement.textContent;
  textElement.textContent = '';
  textElement.style.borderRight = '2px solid var(--kyrios-amber)';
  
  let i = 0;
  const typeInterval = setInterval(() => {
    if (i < text.length) {
      textElement.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typeInterval);
      textElement.style.borderRight = 'none';
    }
  }, 100);
}

// Iniciar efecto typing cuando el hero es visible
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      initTypingEffect();
      heroObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) heroObserver.observe(heroSection);

/* ---------- CURSOR PERSONALIZADO (opcional) ---------- */
function initCustomCursor() {
  // Solo en dispositivos no táctiles
  if (window.matchMedia('(pointer: coarse)').matches) return;
  
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 1px solid var(--kyrios-amber);
    border-radius: 50%;
    pointer-events: none;
    z-index: 99999;
    transition: transform 0.15s ease, opacity 0.15s ease;
    transform: translate(-50%, -50%);
    opacity: 0.5;
  `;
  
  document.body.appendChild(cursor);
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  
  // Efecto hover en elementos interactivos
  const interactiveElements = document.querySelectorAll('a, button, .division-card, .service-card');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2)';
      cursor.style.opacity = '0.2';
      cursor.style.background = 'var(--kyrios-amber)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.opacity = '0.5';
      cursor.style.background = 'transparent';
    });
  });
}

// Descomentar para activar cursor personalizado
// initCustomCursor();

/* ---------- PRECARGA ---------- */
window.addEventListener('load', function() {
  document.body.classList.add('loaded');
});
