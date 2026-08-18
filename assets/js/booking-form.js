/**
 * E-Waste Collection & Recycling Service — Booking Wizard & Form Validation
 * Brand: EcoTech Solutions
 */

document.addEventListener('DOMContentLoaded', () => {
  initDeviceCounters();
  initBookingForm();
  initContactForm();
  initNewsletterForms();
  initCoverageChecker();
});

/* --- Device Item Counters --- */
function initDeviceCounters() {
  const counterItems = document.querySelectorAll('.device-picker-item');

  counterItems.forEach(item => {
    const decBtn = item.querySelector('.counter-btn.dec');
    const incBtn = item.querySelector('.counter-btn.inc');
    const valDisplay = item.querySelector('.counter-val-num');
    let count = 0;

    if (incBtn && valDisplay) {
      incBtn.addEventListener('click', (e) => {
        e.preventDefault();
        count++;
        valDisplay.textContent = count;
        item.classList.add('selected');
        updateTotalItemsCount();
      });
    }

    if (decBtn && valDisplay) {
      decBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (count > 0) {
          count--;
          valDisplay.textContent = count;
          if (count === 0) item.classList.remove('selected');
          updateTotalItemsCount();
        }
      });
    }
  });

  function updateTotalItemsCount() {
    let total = 0;
    document.querySelectorAll('.counter-val-num').forEach(el => {
      total += parseInt(el.textContent, 10) || 0;
    });
    const summaryCount = document.getElementById('bookingTotalItemsDisplay');
    if (summaryCount) {
      summaryCount.textContent = total;
    }
  }
}

/* --- Booking Form Validation & Submission --- */
function initBookingForm() {
  const bookingForm = document.getElementById('pickupBookingForm');
  if (!bookingForm) return;

  const successModal = document.getElementById('bookingSuccessModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Required fields
    const requiredInputs = bookingForm.querySelectorAll('[required]');
    requiredInputs.forEach(input => {
      const group = input.closest('.form-group');
      if (!input.value.trim()) {
        isValid = false;
        if (group) group.classList.add('has-error');
      } else {
        if (group) group.classList.remove('has-error');
      }

      // Email format check
      if (input.type === 'email' && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
          isValid = false;
          if (group) group.classList.add('has-error');
        }
      }
    });

    if (isValid) {
      // Gather summary
      const name = document.getElementById('bookName')?.value || 'Valued Customer';
      const date = document.getElementById('bookDate')?.value || 'Next Available Slot';
      const address = document.getElementById('bookAddress')?.value || 'Your Listed Address';

      const modalName = document.getElementById('modalCustomerName');
      const modalDate = document.getElementById('modalPickupDate');
      const modalAddress = document.getElementById('modalPickupAddress');

      if (modalName) modalName.textContent = name;
      if (modalDate) modalDate.textContent = date;
      if (modalAddress) modalAddress.textContent = address;

      if (successModal) {
        successModal.classList.add('active');
      }

      bookingForm.reset();
      document.querySelectorAll('.device-picker-item').forEach(item => {
        item.classList.remove('selected');
        const num = item.querySelector('.counter-val-num');
        if (num) num.textContent = '0';
      });
      const summaryCount = document.getElementById('bookingTotalItemsDisplay');
      if (summaryCount) summaryCount.textContent = '0';
    }
  });

  if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
    });
  }
}

/* --- Contact Form Validation --- */
function initContactForm() {
  const contactForm = document.getElementById('contactEnquiryForm');
  if (!contactForm) return;

  const contactModal = document.getElementById('contactSuccessModal');
  const closeContactModal = document.getElementById('closeContactModalBtn');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const requiredInputs = contactForm.querySelectorAll('[required]');
    requiredInputs.forEach(input => {
      const group = input.closest('.form-group');
      if (!input.value.trim()) {
        isValid = false;
        if (group) group.classList.add('has-error');
      } else {
        if (group) group.classList.remove('has-error');
      }

      if (input.type === 'email' && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
          isValid = false;
          if (group) group.classList.add('has-error');
        }
      }
    });

    if (isValid) {
      if (contactModal) {
        contactModal.classList.add('active');
      } else {
        alert('Thank you! Your message has been sent successfully. An environmental advisor will contact you shortly.');
      }
      contactForm.reset();
    }
  });

  if (closeContactModal && contactModal) {
    closeContactModal.addEventListener('click', () => {
      contactModal.classList.remove('active');
    });
  }
}

/* --- Newsletter Subscriptions --- */
function initNewsletterForms() {
  const forms = document.querySelectorAll('.footer-newsletter-form, .coming-soon-form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        const originalBtnText = form.querySelector('button')?.textContent;
        const btn = form.querySelector('button');
        if (btn) {
          btn.textContent = 'Subscribed!';
          btn.style.backgroundColor = '#00F59B';
          setTimeout(() => {
            btn.textContent = originalBtnText;
            btn.style.backgroundColor = '';
          }, 3000);
        }
        input.value = '';
      } else if (input) {
        input.style.borderColor = '#FF5E5E';
        setTimeout(() => {
          input.style.borderColor = '';
        }, 2500);
      }
    });
  });
}

/* --- Interactive Postal Coverage Checker --- */
function initCoverageChecker() {
  const checkBtn = document.getElementById('checkCoverageBtn');
  const zipInput = document.getElementById('coverageZipInput');
  const resultDisplay = document.getElementById('coverageResultFeedback');

  if (!checkBtn || !zipInput || !resultDisplay) return;

  checkBtn.addEventListener('click', () => {
    const val = zipInput.value.trim();
    if (!val) {
      resultDisplay.className = 'coverage-result-feedback unavailable';
      resultDisplay.textContent = 'Please enter a valid postal or zip code.';
      return;
    }

    // Interactive simulated check: Any 4-6 character alphanumeric is covered in metro zones
    if (val.length >= 3) {
      resultDisplay.className = 'coverage-result-feedback available';
      resultDisplay.innerHTML = `<strong>Area Active:</strong> Free collection routes available in zone <strong>${val.toUpperCase()}</strong>. Pickups scheduled Mon–Sat.`;
    } else {
      resultDisplay.className = 'coverage-result-feedback unavailable';
      resultDisplay.textContent = `Zone "${val}" is currently serviced by bulk dispatch. Contact our logistics hub.`;
    }
  });
}
