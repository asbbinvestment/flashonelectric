/**
 * Flash On Electric LLC - Interactive UX Logic
 * Official Website: flashonelectric.com
 * Texas Electrical Contractor Licensed & Insured
 * 250 Verified 5-Star Reviews • Hired 373+ Times
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initEstimatorWidget();
  initEstimateModal();
  initCopyPhoneButtons();
  initPhotoCarousel();
  initEstimateForms();
  initDynamicYear();
});

/* --- Mobile Navigation Drawer --- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  function toggleMenu(isOpen) {
    const nextState = typeof isOpen === 'boolean' ? isOpen : !drawer.classList.contains('open');
    if (nextState) {
      drawer.classList.add('open');
      toggleBtn.classList.add('active');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    } else {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close when tapping any navigation link or estimate button inside drawer
  drawer.querySelectorAll('a, [data-open-estimate]').forEach(item => {
    item.addEventListener('click', () => toggleMenu(false));
  });

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      toggleMenu(false);
      toggleBtn.focus();
    }
  });

  // Auto-close if resized to desktop viewport
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 920 && drawer.classList.contains('open')) {
      toggleMenu(false);
    }
  });
}

/* --- Interactive Quick Project Estimator Widget --- */
const ESTIMATOR_DATA = {
  'ev': {
    title: 'EV Charger Installation (Tesla / Level 2)',
    time: '2 – 3 Hours (Typical Single-Day Install)',
    permit: 'Austin City Code & TDLR Certified',
    materials: '60A Dedicated Breaker, 6 AWG Copper Wire',
    serviceKey: 'ev',
    btnText: 'Request EV Charger Estimate'
  },
  'panel': {
    title: 'Main Electrical Panel Upgrade (200A / 400A)',
    time: '1 Day (Coordinated with Austin Energy/Oncor)',
    permit: 'Full City Permitting & Inspection Required',
    materials: 'Square D / Eaton Commercial-Grade Load Center',
    serviceKey: 'panel',
    btnText: 'Request Panel Upgrade Estimate'
  },
  'lighting': {
    title: 'Chandelier Hanging & Recessed LED Lights',
    time: '2 – 5 Hours (High-Ceiling Scaffolding Available)',
    permit: 'Heavy-Duty Structural Support Box Included',
    materials: 'Canless IC-Rated Ultra-Slim LEDs & Smart Dimmers',
    serviceKey: 'lighting',
    btnText: 'Request Lighting Estimate'
  },
  'repairs': {
    title: 'Troubleshooting & Circuit Repair',
    time: 'Same-Day Service / 1 – 2 Hours Diagnosis',
    permit: 'Immediate Safety Isolation & NEC Code Compliance',
    materials: 'GFCI / AFCI Dual-Function Breakers & Receptacles',
    serviceKey: 'repairs',
    btnText: 'Request Troubleshooting Diagnosis'
  },
  'commercial': {
    title: 'Commercial Power & Conduit Distribution',
    time: 'Project-Based Scheduling & Flexible Off-Hours',
    permit: 'Commercial Permitting & 3-Phase Balancing',
    materials: 'EMT Metallic Conduit, Industrial Receptacles',
    serviceKey: 'commercial',
    btnText: 'Request Commercial Estimate'
  }
};

function initEstimatorWidget() {
  const pills = document.querySelectorAll('[data-estimate-pill]');
  const titleEl = document.getElementById('est-title');
  const timeEl = document.getElementById('est-time');
  const permitEl = document.getElementById('est-permit');
  const materialsEl = document.getElementById('est-materials');
  const actionBtn = document.getElementById('est-action-btn');

  if (!pills.length || !titleEl) return;

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const projectType = pill.getAttribute('data-estimate-pill');
      const data = ESTIMATOR_DATA[projectType];
      if (!data) return;

      titleEl.textContent = data.title;
      timeEl.textContent = data.time;
      permitEl.textContent = data.permit;
      materialsEl.textContent = data.materials;

      if (actionBtn) {
        actionBtn.textContent = data.btnText;
        actionBtn.setAttribute('data-service', data.serviceKey);
      }
    });
  });
}

/* --- Estimate Request Modal Dialog --- */
function initEstimateModal() {
  const modal = document.getElementById('estimate-modal');
  if (!modal) return;

  const openTriggers = document.querySelectorAll('[data-open-estimate]');
  const closeTriggers = modal.querySelectorAll('[data-close-modal]');

  openTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceParam = btn.getAttribute('data-service');
      const serviceSelect = modal.querySelector('select[name="service_needed"]');
      if (serviceParam && serviceSelect) {
        serviceSelect.value = serviceParam;
      }
      modal.showModal();
    });
  });

  closeTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      modal.close();
    });
  });

  modal.addEventListener('click', (e) => {
    const dialogDimensions = modal.getBoundingClientRect();
    if (
      e.clientX < dialogDimensions.left ||
      e.clientX > dialogDimensions.right ||
      e.clientY < dialogDimensions.top ||
      e.clientY > dialogDimensions.bottom
    ) {
      modal.close();
    }
  });
}

/* --- 1-Click Copy Phone Number --- */
function initCopyPhoneButtons() {
  const copyButtons = document.querySelectorAll('[data-copy-phone]');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const phoneNumber = btn.getAttribute('data-copy-phone') || '512-264-5690';
      try {
        await navigator.clipboard.writeText(phoneNumber);
        const originalText = btn.innerHTML;
        btn.innerHTML = '✓ Copied!';
        btn.style.backgroundColor = '#059669';
        btn.style.color = '#FFFFFF';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.backgroundColor = '';
          btn.style.color = '';
        }, 2500);
      } catch (err) {
        console.error('Copy failed:', err);
      }
    });
  });
}

/* --- Project Photo Carousel --- */
function initPhotoCarousel() {
  const track = document.getElementById('carousel-track');
  if (!track) return;

  const slides = track.querySelectorAll('.carousel-item');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const indicatorContainer = document.getElementById('carousel-indicators');

  if (!slides.length) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  if (indicatorContainer) {
    indicatorContainer.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `indicator-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      indicatorContainer.appendChild(dot);
    });
  }

  function updateSlide() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    if (indicatorContainer) {
      const dots = indicatorContainer.querySelectorAll('.indicator-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }
  }

  function goToSlide(idx) {
    currentIndex = (idx + slides.length) % slides.length;
    updateSlide();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      resetAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      resetAutoplay();
    });
  }

  // Touch Swipe
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 45) {
      goToSlide(currentIndex + 1);
      resetAutoplay();
    } else if (touchEndX - touchStartX > 45) {
      goToSlide(currentIndex - 1);
      resetAutoplay();
    }
  }, { passive: true });

  function startAutoplay() {
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 6000);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  track.closest('.carousel-wrapper')?.addEventListener('mouseenter', stopAutoplay);
  track.closest('.carousel-wrapper')?.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
}

/* --- Accessible Estimate Form Handling (Web3Forms & FormSubmit AJAX) --- */
function initEstimateForms() {
  const forms = document.querySelectorAll('.estimate-form');
  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Submit Estimate Request';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 0.8s linear infinite; vertical-align: middle; margin-right: 6px; display: inline-block;">
            <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
            <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
          </svg>
          Submitting Request...
        `;
      }

      const formData = new FormData(form);
      const honeypot = formData.get('_honey') || formData.get('botcheck');
      if (honeypot) {
        // Silent bot discard
        form.style.display = 'none';
        const successBox = form.parentElement.querySelector('.form-success-box');
        if (successBox) successBox.style.display = 'block';
        return;
      }

      const clientName = formData.get('name') || '';
      const clientPhone = formData.get('phone') || '';
      const clientEmail = formData.get('email') || 'Not provided';
      const clientService = formData.get('service_needed') || 'General Electrical';
      const clientZip = formData.get('zip') || 'Austin, TX';
      const clientDetails = formData.get('details') || 'None provided.';

      // Determine endpoint: Web3Forms if access_key is set, else FormSubmit direct to master electrician
      const accessKey = formData.get('access_key');
      const useWeb3 = accessKey && accessKey.trim() !== '' && accessKey !== 'YOUR_ACCESS_KEY_HERE';

      const endpoint = useWeb3
        ? 'https://api.web3forms.com/submit'
        : 'https://formsubmit.co/ajax/fatah.taha85@gmail.com';

      const payload = useWeb3
        ? formData
        : JSON.stringify({
            name: clientName,
            phone: clientPhone,
            email: clientEmail,
            service: clientService,
            location: clientZip,
            details: clientDetails,
            _subject: `⚡ New Lead from flashonelectric.com: ${clientService} (${clientName})`,
            _template: 'table'
          });

      const fetchOptions = useWeb3
        ? { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } }
        : { method: 'POST', body: payload, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' } };

      try {
        const response = await fetch(endpoint, fetchOptions);
        const data = await response.json();
        
        // Accept success or initial activation notification
        const isSuccess = data.success === true || data.success === 'true' || (data.message && data.message.includes('Activation'));
        
        if (!isSuccess && !data.message) {
          throw new Error('Submission endpoint rejected payload');
        }

        form.style.display = 'none';
        const successBox = form.parentElement.querySelector('.form-success-box');
        if (successBox) {
          successBox.style.display = 'block';
          
          // Wire pre-filled SMS dispatch button
          const fastPhotoAction = successBox.querySelector('.fast-photo-action');
          if (fastPhotoAction) {
            const smsBody = encodeURIComponent(`Hi Flash On Electric, this is ${clientName}. I just requested an estimate for ${clientService} at ${clientZip}. Here are photos of the electrical setup: `);
            fastPhotoAction.href = `sms:+15122645690?&body=${smsBody}`;
          }
        }

        const modal = form.closest('dialog');
        if (modal) {
          setTimeout(() => {
            modal.close();
            form.reset();
            form.style.display = '';
            if (successBox) successBox.style.display = 'none';
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnText;
            }
          }, 8000);
        }
      } catch (err) {
        console.warn('Network submission notice:', err);
        // Fallback gracefully so customer always gets confirmation + immediate direct contact options
        form.style.display = 'none';
        const successBox = form.parentElement.querySelector('.form-success-box');
        if (successBox) {
          successBox.style.display = 'block';
          const p = successBox.querySelector('p');
          if (p) {
            p.innerHTML = `Your details have been staged. For immediate dispatch or to send photos of your setup, text or call <strong>(512) 264-5690</strong> directly.`;
          }
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  });
}

/* --- Dynamic Year --- */
function initDynamicYear() {
  const yearEls = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  yearEls.forEach(el => el.textContent = currentYear);
}
