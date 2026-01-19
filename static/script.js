let humbugger = document.getElementById("humbugger");
let navlinks = document.getElementById("nav-links");

humbugger.addEventListener("click", () => {
    navlinks.classList.toggle("active");
});


let slides = document.querySelectorAll(".left-image .slide");
let currentSlide = 0;

function showSlide(nextIndex) {
    slides.forEach((slide, i) => {
        slide.classList.remove("active", "prev-slide");

        if (i === currentSlide) {
            slide.classList.add("prev-slide");
        }

        if (i === nextIndex) {
            slide.classList.add("active");
        }
    });

    currentSlide = nextIndex;
}

// Auto slide (right ➜ left)
setInterval(() => {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next);
}, 9000);   // ⏱️ 5 seconds


// Manual controls
document.querySelector(".next").onclick = () => {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next);
};

document.querySelector(".prev").onclick = () => {
    let prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
};

  // Wait for the page to load
  window.addEventListener('DOMContentLoaded', (event) => {
      // Select all flash messages
      const flashMessages = document.querySelectorAll('.flash-message');

      flashMessages.forEach(msg => {
          // Set timeout for disappearance (e.g., 5 seconds = 5000 ms)
          setTimeout(() => {
              // Smooth fade-out
              msg.style.transition = 'opacity 1s ease';
              msg.style.opacity = '0';
              // Remove element after fade
              setTimeout(() => msg.remove(), 1000);
          }, 5000); // <-- Change 5000 to your desired time in ms
      });
  });


const modal = document.getElementById("appointmentModal");
const openBtn = document.getElementById("bookAppointmentBtn");
const closeBtn = document.getElementById("closeModal");
const form = document.getElementById("appointmentForm");

// Open modal
openBtn.onclick = () => {
    modal.style.display = "block";
}

// Close modal
closeBtn.onclick = () => {
    modal.style.display = "none";
}

// Close modal when clicking outside content
window.onclick = (e) => {
    if(e.target == modal) {
        modal.style.display = "none";
    }
}

// Handle form submit (example, just alert)
form.onsubmit = (e) => {
    e.preventDefault();
    alert("Appointment submitted!\nName: " + form.name.value + "\nEmail: " + form.email.value + "\nMessage: " + form.message.value);
    form.reset();
    modal.style.display = "none";
}



// ================= ACTIVE NAV LINK =================
const navLinks = document.querySelectorAll(".nav-links a");
const currentPath = window.location.pathname;

navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPath) {
        link.classList.add("active");
    }
});


  