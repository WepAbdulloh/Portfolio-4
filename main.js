// 3D tilt effect
const card = document.getElementById("card");
card.addEventListener("mousemove", (e) => {
  const rect = card.getBoundingClientRect();
  let x = (e.clientX - rect.left) / rect.width - 0.5;
  let y = (e.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
});
card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateY(0) rotateX(0)";
});

// Like button with hearts
const like = document.getElementById("like");
like.addEventListener("click", () => {
  like.classList.toggle("active");
  if (like.classList.contains("active")) {
    for (let i = 0; i < 6; i++) {
      let heart = document.createElement("span");
      heart.textContent = "❤️";
      heart.style.position = "absolute";
      heart.style.left = like.offsetLeft + 20 + "px";
      heart.style.top = like.offsetTop + 10 + "px";
      heart.style.fontSize = "14px";
      heart.style.animation = `floatUp 1s ease forwards`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1000);
    }
  }
});

// floating hearts animation
const style = document.createElement("style");
style.textContent = `@keyframes floatUp{
      0%{opacity:1; transform:translateY(0) scale(1);}
      100%{opacity:0; transform:translateY(-60px) scale(1.5);}
    }`;
document.head.appendChild(style);
// Navbar scroll effect
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Dark/Light mode toggle
const modeToggle = document.getElementById("mode-toggle");
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  if (document.body.classList.contains("light-mode")) {
    modeToggle.textContent = "☀️";
  } else {
    modeToggle.textContent = "🌙";
  }
});

// Burger menu
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
// 3D tilt effect
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 15}deg) rotateX(${y * -15}deg) scale(1.02)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0) rotateX(0) scale(1)";
  });
});


(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // initialize groups
  const groups = Array.from(form.querySelectorAll('.input-group'));
  groups.forEach(group => {
    const input = group.querySelector('input, textarea');
    // mark filled if value exists (for prefilled fields/autofill)
    if (input.value && input.value.trim() !== '') group.classList.add('filled');

    // focus/blur handlers
    input.addEventListener('focus', () => {
      group.classList.add('focused');
      group.classList.remove('error', 'shake');
    });
    input.addEventListener('blur', () => {
      group.classList.remove('focused');
      if (input.value && input.value.trim() !== '') group.classList.add('filled');
      else group.classList.remove('filled');
    });

    // remove error on input
    input.addEventListener('input', () => {
      group.classList.remove('error', 'shake');
    });

    // optional: handle Enter for textareas (prevent submit)
    if (input.tagName.toLowerCase() === 'textarea') {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) { // Ctrl+Enter to submit
          form.requestSubmit();
        }
      });
    }
  });

  // validation helper
  function validateGroup(group) {
    const input = group.querySelector('input, textarea');
    if (!input) return true;
    // required check
    if (input.hasAttribute('required')) {
      if (!input.value || input.value.trim() === '') {
        return false;
      }
    }
    // pattern check (phone)
    if (input.pattern) {
      const re = new RegExp(input.pattern);
      if (!re.test(input.value)) return false;
    }
    // email simple check
    if (input.type === 'email') {
      const v = input.value;
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      if (!ok) return false;
    }
    return true;
  }

  // on submit: validate and show animations
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    groups.forEach(group => {
      const ok = validateGroup(group);
      if (!ok) {
        valid = false;
        group.classList.add('error');
        // trigger shake
        group.classList.remove('shake');
        // reflow to restart animation
        void group.offsetWidth;
        group.classList.add('shake');
      } else {
        group.classList.remove('error');
      }
    });

    if (!valid) {
      // focus first invalid
      const first = form.querySelector('.input-group.error input, .input-group.error textarea');
      if (first) first.focus();
      return;
    }

    // Simulate sending: disable button + show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      const prev = submitBtn.textContent;
      submitBtn.textContent = 'Yuborilmoqda...';
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = prev;
        // success feedback
        form.reset();
        groups.forEach(g => g.classList.remove('filled'));
        alert('Xabaringiz yuborildi — rahmat!');
      }, 900);
    } else {
      // fallback
      alert('Xabaringiz yuborildi — rahmat!');
      form.reset();
      groups.forEach(g => g.classList.remove('filled'));
    }
  });

  // Optional: enhance click on label to focus input (for older browsers)
  groups.forEach(g => {
    const lbl = g.querySelector('label');
    if (lbl) lbl.addEventListener('click', () => {
      const inp = g.querySelector('input, textarea');
      if (inp) inp.focus();
    });
  });

})();