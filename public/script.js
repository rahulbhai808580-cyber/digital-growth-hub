// Digital Growth Hub — Premium Interactions JS

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Mobile Menu Toggle
  const nav = document.querySelector('.nav');
  document.addEventListener('click', (e) => {
    const burger = e.target.closest('.hamburger');
    if (burger) {
      nav.classList.toggle('open');
    }
    if (e.target.closest('.mobile-menu a')) {
      nav.classList.remove('open');
    }
  });

  // 2. Sticky Navbar Scroll Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // 3. Scroll Reveal Animations (Intersection Observer)
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    reveals.forEach(r => revealObserver.observe(r));
  }

  // 4. Statistics Count-up Animations
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          const target = parseInt(entry.target.dataset.target, 10);
          const suffix = entry.target.dataset.suffix || '';
          let count = 0;
          const duration = 1500; // Total count-up duration in ms
          const stepTime = 20; // Step duration in ms
          const totalSteps = duration / stepTime;
          const increment = Math.ceil(target / totalSteps);
          
          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              entry.target.innerText = target + suffix;
              clearInterval(timer);
            } else {
              entry.target.innerText = count + suffix;
            }
          }, stepTime);
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(c => counterObserver.observe(c));
  }

  // 5. Portfolio Filtering with Fade Animations
  const filtersContainer = document.querySelector('.filters');
  if (filtersContainer) {
    document.addEventListener('click', (e) => {
      const f = e.target.closest('.filter');
      if (!f) return;
      
      document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
      f.classList.add('active');
      
      const cat = f.dataset.cat;
      const works = document.querySelectorAll('.work');
      
      works.forEach(w => {
        // Fade out active items first
        w.classList.add('fade-out');
        
        setTimeout(() => {
          if (cat === 'all' || w.dataset.cat === cat) {
            w.style.display = '';
            // Allow display change to reflect before fading back in
            requestAnimationFrame(() => {
              w.classList.remove('fade-out');
            });
          } else {
            w.style.display = 'none';
          }
        }, 300); // Must match transition speed in CSS
      });
    });
  }

  // 6. Testimonial Slider Rotation
  const track = document.getElementById('testimonialTrack');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('testimonialDots');
  
  if (track && slides.length > 0 && dotsContainer) {
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Generate navigation dots dynamically
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button');
      dot.classList.add('testimonial-dot');
      dot.setAttribute('aria-label', `Go to testimonial slide ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
    
    const dots = document.querySelectorAll('.testimonial-dot');
    
    function goToSlide(n) {
      currentSlide = n;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
      });
    }
    
    // Autoplay slide rotation every 6 seconds
    let slideInterval = setInterval(() => {
      goToSlide((currentSlide + 1) % totalSlides);
    }, 6000);
    
    // Reset autoplay when a user manually interacts
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => {
          goToSlide((currentSlide + 1) % totalSlides);
        }, 6000);
      });
    });
  }

  // 7. Interactive Pricing Estimator Calculator
  const calcItems = document.querySelectorAll('.calc-option-item');
  const calcSummaryList = document.getElementById('calcSummaryList');
  const calcTotalPrice = document.getElementById('calcTotalPrice');
  const calcWhatsAppBtn = document.getElementById('calcWhatsAppBtn');
  
  if (calcItems.length > 0 && calcSummaryList && calcTotalPrice && calcWhatsAppBtn) {
    function updateCalculator() {
      let total = 0;
      let selectedServices = [];
      calcSummaryList.innerHTML = '';
      
      calcItems.forEach(item => {
        const checkbox = item.querySelector('.calc-checkbox');
        if (checkbox.checked) {
          item.classList.add('selected');
          const price = parseInt(item.dataset.price, 10);
          const title = item.dataset.title;
          total += price;
          selectedServices.push(title);
          
          const summaryItem = document.createElement('div');
          summaryItem.classList.add('calc-summary-item');
          summaryItem.innerHTML = `<span>${title}</span><span>₹${price.toLocaleString('en-IN')}</span>`;
          calcSummaryList.appendChild(summaryItem);
        } else {
          item.classList.remove('selected');
        }
      });
      
      if (selectedServices.length === 0) {
        calcSummaryList.innerHTML = '<div class="calc-empty-state">Select services on the left to estimate price</div>';
        calcTotalPrice.innerText = '₹0';
        calcWhatsAppBtn.style.opacity = '0.5';
        calcWhatsAppBtn.style.pointerEvents = 'none';
      } else {
        calcTotalPrice.innerText = `₹${total.toLocaleString('en-IN')}`;
        calcWhatsAppBtn.style.opacity = '1';
        calcWhatsAppBtn.style.pointerEvents = 'auto';
      }
      
      const wa = '917067326325';
      const text = `Hi Digital Growth Hub! I just computed an estimate for my business:
Services: ${selectedServices.join(', ')}
Total Estimated Price: ₹${total.toLocaleString('en-IN')}

I would like to set up a free consultation to discuss.`;
      
      calcWhatsAppBtn.href = `https://wa.me/917067326325?text=${encodeURIComponent(text)}`;
    }
    
    calcItems.forEach(item => {
      item.addEventListener('click', (e) => {
        const checkbox = item.querySelector('.calc-checkbox');
        if (e.target !== checkbox) {
          checkbox.checked = !checkbox.checked;
        }
        updateCalculator();
      });
    });
    
    updateCalculator(); // Initialize pricing calculation on load
  }

  // 8. Contact Form Validator (Inline Messages instead of alerts)
  const form = document.getElementById('contactForm');
  if (form) {
    const requiredFields = form.querySelectorAll('input[required], textarea[required]');
    
    function validateField(input) {
      const container = input.closest('.field');
      if (!container) return true;
      
      // Clear errors
      container.classList.remove('has-error');
      const currentErrorMsg = container.querySelector('.error-msg');
      if (currentErrorMsg) currentErrorMsg.remove();
      
      let isValid = true;
      let errorText = '';
      const val = input.value.trim();
      
      if (input.name === 'name') {
        if (!val) {
          isValid = false;
          errorText = 'Please enter your name.';
        } else if (val.length < 2) {
          isValid = false;
          errorText = 'Name must be at least 2 characters.';
        }
      } else if (input.name === 'phone') {
        if (!val) {
          isValid = false;
          errorText = 'Please enter your phone number.';
        } else if (!/^[0-9+\-\s]{8,15}$/.test(val)) {
          isValid = false;
          errorText = 'Please enter a valid phone number (8–15 digits).';
        }
      } else if (input.name === 'message') {
        if (!val) {
          isValid = false;
          errorText = 'Please describe your business requirements.';
        } else if (val.length < 10) {
          isValid = false;
          errorText = 'Please provide a bit more detail (at least 10 characters).';
        }
      }
      
      if (!isValid) {
        container.classList.add('has-error');
        const err = document.createElement('span');
        err.classList.add('error-msg');
        err.innerText = errorText;
        container.appendChild(err);
      }
      
      return isValid;
    }
    
    requiredFields.forEach(field => {
      // Validate when focus leaves the input
      field.addEventListener('blur', () => validateField(field));
      
      // Dynamically clear formatting errors while editing
      field.addEventListener('input', () => {
        if (field.closest('.field').classList.contains('has-error')) {
          validateField(field);
        }
      });
    });
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let formOk = true;
      
      requiredFields.forEach(field => {
        const isOk = validateField(field);
        if (!isOk) formOk = false;
      });
      
      if (!formOk) {
        const firstErr = form.querySelector('.field.has-error input, .field.has-error textarea');
        if (firstErr) firstErr.focus();
        return;
      }
      
      const formData = new FormData(form);
      const name = formData.get('name').toString().trim();
      const phone = formData.get('phone').toString().trim();
      const service = formData.get('service') || '';
      const message = formData.get('message').toString().trim();
      
      const whatsappText = `Hi Digital Growth Hub! I'm ${name} (${phone}).\nService of Interest: ${service}\n\nDetails: ${message}`;
      const waNumber = '917067326325';
      
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(whatsappText)}`, '_blank');
    });
  }
});
