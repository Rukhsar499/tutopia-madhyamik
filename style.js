 
    function runSequentialAnimation() {
      document.body.classList.remove('is-loaded');
      void document.body.offsetWidth;
      requestAnimationFrame(() => {
        document.body.classList.add('is-loaded');
      });
    }

    window.addEventListener('DOMContentLoaded', () => {
      runSequentialAnimation();

      // General fade-up observer
      const revealEls = document.querySelectorAll('.reveal-on-scroll');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      }, { threshold: 0.12 });

      revealEls.forEach((el) => observer.observe(el));

      // One-by-one staggered section observer (for Yellow Banner & 4-Step Timeline)
      const staggerGroups = document.querySelectorAll('.stagger-group');
      const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      }, { threshold: 0.15 });

      staggerGroups.forEach((group) => staggerObserver.observe(group));
    });

    document.getElementById('replayAnimBtn').addEventListener('click', () => {
      // Reset scroll-reveal & stagger animations so they play one-by-one again
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.remove('revealed'));
      document.querySelectorAll('.stagger-group').forEach((el) => el.classList.remove('in-view'));

      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(runSequentialAnimation, 160);
    });

    // Student Enquiry Form Validation
    const enquiryForm = document.getElementById('madhyamikEnquiryForm');
    const feedbackBox = document.getElementById('formFeedback');
    const mobileInput = document.getElementById('mobileNumber');

    mobileInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
    });

    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('studentName').value.trim();
      const mobile = mobileInput.value.trim();

      feedbackBox.classList.remove('d-none', 'bg-danger-subtle', 'text-danger', 'bg-success-subtle', 'text-success');

      if (!name) {
        feedbackBox.textContent = 'Please enter your full name.';
        feedbackBox.classList.add('bg-danger-subtle', 'text-danger');
        return;
      }

      if (!/^\d{10}$/.test(mobile)) {
        feedbackBox.textContent = 'Please enter a valid 10-digit mobile number.';
        feedbackBox.classList.add('bg-danger-subtle', 'text-danger');
        return;
      }

      feedbackBox.textContent = `Thank you, ${name}! Our counsellor will call you shortly on ${mobile}.`;
      feedbackBox.classList.add('bg-success-subtle', 'text-success');
      enquiryForm.reset();
    });

     
    function triggerSequentialEntrance() {
      document.body.classList.remove('is-loaded');
      void document.body.offsetWidth;
      requestAnimationFrame(() => {
        document.body.classList.add('is-loaded');
      });
    }

    window.addEventListener('DOMContentLoaded', () => {
      triggerSequentialEntrance();

      // IntersectionObserver for one-by-one staggered scroll reveal
      const staggerGroups = document.querySelectorAll('.stagger-group');
      const groupObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      }, { threshold: 0.14 });

      staggerGroups.forEach((group) => groupObserver.observe(group));
    });

    // Replay Animation Button Handler
    document.getElementById('replayHistoryAnimBtn').addEventListener('click', () => {
      document.querySelectorAll('.stagger-group').forEach((group) => group.classList.remove('in-view'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        triggerSequentialEntrance();
        // Re-observe scroll groups if already visible in viewport
        document.querySelectorAll('.stagger-group').forEach((group) => {
          const rect = group.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.9) {
            group.classList.add('in-view');
          }
        });
      }, 180);
    });

    // Interactive Form Validation & Confirmation Feedback
    const histForm = document.getElementById('historyEnquiryForm');
    const histToast = document.getElementById('histFormToast');
    const histMobile = document.getElementById('histMobileNumber');

    histMobile.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
    });

    histForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('histStudentName').value.trim();
      const mobile = histMobile.value.trim();

      histToast.classList.remove('d-none');

      if (!name) {
        histToast.style.backgroundColor = 'rgba(220, 38, 38, 0.9)';
        histToast.style.color = '#FFFFFF';
        histToast.textContent = 'Please enter your full name.';
        return;
      }

      if (!/^\d{10}$/.test(mobile)) {
        histToast.style.backgroundColor = 'rgba(220, 38, 38, 0.9)';
        histToast.style.color = '#FFFFFF';
        histToast.textContent = 'Please enter a valid 10-digit mobile number.';
        return;
      }

      histToast.style.backgroundColor = 'rgba(16, 185, 129, 0.92)';
      histToast.style.color = '#FFFFFF';
      histToast.textContent = `Thank you, ${name}! Our History mentor will contact you on ${mobile}.`;
      histForm.reset();
    });
  
  