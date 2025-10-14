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
      icon.classList.remove("fa-times"); // اضافة ال x والغائها
      icon.classList.add("fa-bars"); // اضافة ال 3 خطوط والغائها
    }
  });

  // Handle dropdown clicks on mobile
  if (window.innerWidth <= 1024) {
    const dropdownParents = document.querySelectorAll(
      ".nav-links > li:has(ul.dropdown)"
    );

    dropdownParents.forEach((parent) => {
      const link = parent.querySelector("> a");

      link.addEventListener("click", function (e) {
        if (window.innerWidth <= 1024) {
          e.preventDefault();
          parent.classList.toggle("active");
        }
      });
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener("click", function (event) {
    const isClickInsideNav = topNav.contains(event.target);
    const isClickOnToggle = navToggle.contains(event.target);

    if (
      !isClickInsideNav &&
      !isClickOnToggle &&
      topNav.classList.contains("active")
    ) {
      topNav.classList.remove("active");
      const icon = navToggle.querySelector("i");
      icon.classList.remove("fa-times");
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

  // Handle file upload display
  if (fileInput) {
    fileInput.addEventListener("change", function () {
      if (this.files && this.files[0]) {
        const fileName = this.files[0].name;
        fileText.textContent = fileName;
        fileLabel.style.borderColor = "#ff963c";
      }
    });
  }

  // Form submission
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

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
      fileLabel.style.borderColor = "#d9d9d9";
    });
  }
});

// Smooth scroll for breadcrumb links
// document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
//   anchor.addEventListener("click", function (e) {
//     e.preventDefault();
//     const target = document.querySelector(this.getAttribute("href"));
//     if (target) {
//       target.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     }
//   });
// });

// Add animation on scroll for form elements
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe form groups
document.querySelectorAll(".form-group-section").forEach((group) => {
  group.style.opacity = "0";
  group.style.transform = "translateY(20px)";
  group.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(group);
});
