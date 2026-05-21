window.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".link, .button");
  links.forEach((link) => {
    link.addEventListener("mousemove", (event) => {
      const rect = link.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      link.style.transform = `translate3d(${x * 0.04}px, ${y * 0.05}px, 0)`;
    });

    link.addEventListener("mouseleave", () => {
      link.style.transform = "translate3d(0, 0, 0)";
    });
  });

  const cards = document.querySelectorAll(".feature-card, .showcase-card, .stat-card, .preview-card, .register-card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(24px)";
    setTimeout(() => {
      card.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 220 * index);
  });

  const registerForm = document.getElementById("registerForm");
  const registerFeedback = document.getElementById("registerFeedback");
  if (registerForm && registerFeedback) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const username = registerForm.username.value.trim();
      const email = registerForm.email.value.trim();
      const password = registerForm.password.value;
      if (username.length < 3) {
        registerFeedback.textContent = "اسم المستخدم يجب أن يكون 3 أحرف أو أكثر.";
        registerFeedback.classList.add("visible");
        return;
      }
      if (password.length < 6) {
        registerFeedback.textContent = "كلمة المرور يجب أن تكون 6 أحرف أو أكثر.";
        registerFeedback.classList.add("visible");
        return;
      }
      if (!registerForm.email.checkValidity()) {
        registerFeedback.textContent = "الرجاء إدخال بريد إلكتروني صالح.";
        registerFeedback.classList.add("visible");
        return;
      }
      registerFeedback.textContent = "تم التسجيل بنجاح! تحقق من بريدك الإلكتروني.";
      registerFeedback.classList.add("visible");
      registerForm.reset();
    });
  }

  const googleSignIn = document.getElementById("googleSignIn");
  if (googleSignIn && registerFeedback) {
    googleSignIn.addEventListener("click", () => {
      const clientId = "YOUR_GOOGLE_CLIENT_ID";
      const redirectUri = "YOUR_REDIRECT_URI";
      if (clientId.includes("YOUR_") || redirectUri.includes("YOUR_")) {
        registerFeedback.textContent = "يرجى تعديل client_id و redirect_uri لتفعيل تسجيل دخول Google.";
        registerFeedback.classList.add("visible");
        return;
      }

      const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=openid%20email%20profile&prompt=select_account`;
      window.location.href = authUrl;
    });
  }

  if (typeof gsap !== "undefined") {
    gsap.to(".glow-layer", {
      duration: 16,
      opacity: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".grid-layer", {
      duration: 28,
      x: 36,
      y: -22,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".particles-layer", {
      duration: 22,
      x: -42,
      y: 34,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }
});
