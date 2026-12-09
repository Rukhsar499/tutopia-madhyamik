 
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

    

    
    
document.addEventListener("DOMContentLoaded", function () {
    const languagePages = {
        geography: {
            english: "/madhyamik-geography-guide.html",
            bengali: "/bn/madhyamik-geography-guide.html"
        },
        history: {
            english: "/madhyamik-history-guide.html",
            bengali: "/bn/madhyamik-history-guide.html"
        },
        mathematics: {
            english: "/madhyamik-mathematics-guide.html",
            bengali: "/bn/madhyamik-mathematics-guide.html"
        },
        "physical-science": {
            english: "/madhyamik-physical-science-guide.html",
            bengali: "/bn/madhyamik-physical-science-guide.html"
        },
        "life-science": {
            english: "/madhyamik-life-science-guide.html",
            bengali: "/bn/madhyamik-life-science-guide.html"
        }
    };

    const currentPath = window.location.pathname.replace(/\/+$/, "").toLowerCase();
    const switchBtn = document.getElementById("language-switch-btn");
    const switchText = document.getElementById("language-switch-text");

    if (!switchBtn || !switchText) {
        console.log("Language switch button HTML not found.");
        return;
    }

    // Subfolder prefix (agar ho) detect karne ke liye helper
    function getBasePrefix(fullPath, mappedPath) {
        const idx = fullPath.lastIndexOf(mappedPath);
        return idx > 0 ? fullPath.slice(0, idx) : "";
    }

    let currentSubject = null;
    let currentLanguage = null;
    let basePrefix = "";

    for (const subject in languagePages) {
        const englishURL = languagePages[subject].english.toLowerCase();
        const bengaliURL = languagePages[subject].bengali.toLowerCase();

        if (currentPath === englishURL || currentPath.endsWith(englishURL)) {
            currentSubject = subject;
            currentLanguage = "english";
            basePrefix = getBasePrefix(currentPath, englishURL);
            break;
        }

        if (currentPath === bengaliURL || currentPath.endsWith(bengaliURL)) {
            currentSubject = subject;
            currentLanguage = "bengali";
            basePrefix = getBasePrefix(currentPath, bengaliURL);
            break;
        }
    }

    if (!currentSubject || !currentLanguage) {
        switchBtn.style.display = "none";
        console.log("Current page URL is not mapped:", currentPath);
        return;
    }

    if (currentLanguage === "english") {
        switchBtn.href = basePrefix + languagePages[currentSubject].bengali;
        switchText.textContent = "বাংলা";
    } else {
        switchBtn.href = basePrefix + languagePages[currentSubject].english;
        switchText.textContent = "English";
    }

    switchBtn.style.display = "flex";
});

  
  