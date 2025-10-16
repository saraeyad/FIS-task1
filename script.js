// Mobile Navigation Toggle
document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.querySelector(".nav-toggle");
  const topNav = document.querySelector(".top-nav");
  const navLinks = document.querySelectorAll(".nav-links > li > a");

  // Toggle mobile menu
  navToggle.addEventListener("click", function () {
    topNav.classList.toggle("active");

    // Animate hamburger icon
    const icon = this.querySelector("i");
    if (topNav.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
    } else {
      icon.classList.remove("fa-times"); // addeding the X ICON AND REMOVING it
      icon.classList.add("fa-bars");
    }
  });
  // Handle window resize
  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (window.innerWidth > 1024 && topNav.classList.contains("active")) {
        topNav.classList.remove("active");
        const icon = navToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    }, 250);
  });
});

// Form validation and file upload handling
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("Form");
  const fileInput = document.getElementById("cv");
  const fileLabel = document.querySelector(".file-upload-label");
  const fileText = document.querySelector(".file-upload-text");

  //Handle file upload display
  if (fileInput) {
    fileInput.addEventListener("change", function () {
      if (this.files && this.files[0]) {
        const fileName = this.files[0].name;
        fileText.textContent = fileName;
      }
    });
  }

  // Form submission
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      console.log("Form submitted");
      // Basic validation
      const fullName = document.getElementById("fullName").value.trim();
      const phoneNumber = document.getElementById("phoneNumber").value.trim();
      const location = document.getElementById("location").value;
      const experience = document.getElementById("experience").value;
      const cv = document.getElementById("cv").files[0];

      if (!fullName || !phoneNumber || !location || !experience || !cv) {
        alert("الرجاء تعبئة جميع الحقول المطلوبة");
        return;
      }

      // Success message (replace with actual form submission)
      alert("تم إرسال طلبك بنجاح! سنتواصل معك قريباً");
      form.reset();
      fileText.textContent = "الرجاء إرفاق السيرة الذاتية";
    });
  }
});
//Add animation on scroll for form elements
const groups = document.querySelectorAll(".form-group-section");

groups.forEach((el) => {
  el.style.opacity = 0;
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.opacity = 1;
        e.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 }
);

groups.forEach((el) => observer.observe(el));
