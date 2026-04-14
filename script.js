/* ===================================== */
/* WAIT FOR PAGE TO LOAD COMPLETELY */
/* ===================================== */
/* 
   Ensures all DOM elements are available before manipulation
   Using DOMContentLoaded for initial setup
   Load event for loading animation
*/

// Handle loading animation fade out
window.addEventListener('load', function() {
    // Small delay for smoother experience
    setTimeout(function() {
        // Get loading overlay element
        const loading = document.getElementById('loading');
        // Add hidden class to fade out
        if (loading) {
            loading.classList.add('hidden');
        }
    }, 500); // 500ms delay shows spinner briefly for polished feel
});


/* ===================================== */
/* NAVBAR SCROLL EFFECT */
/* ===================================== */
/* 
   Changes navbar appearance when user scrolls down
   Adds 'scrolled' class for styling
*/

window.addEventListener('scroll', function() {
    // Get navbar element
    const nav = document.getElementById('navbar');
    
    // Check if page has scrolled more than 50px
    if (window.scrollY > 50) {
        // Add scrolled class for condensed style
        if (nav) nav.classList.add('scrolled');
    } else {
        // Remove scrolled class at top of page
        if (nav) nav.classList.remove('scrolled');
    }
});


/* ===================================== */
/* PROJECT BUTTON INTERACTIONS */
/* ===================================== */
/* 
   Toggles visibility of case study content for both projects
   Updates button text based on state
   Waits for DOM to be ready
*/

document.addEventListener("DOMContentLoaded", function() {
    
    // =====================================
    // EMOTIONAL PATTERN ANALYZER BUTTON
    // =====================================
    const epaButton = document.getElementById("epaButton");
    const epaCase = document.getElementById("epaCase");

    if (epaButton && epaCase) {
        epaButton.addEventListener("click", function() {
            // Toggle hidden class on case study
            epaCase.classList.toggle("hidden");
            
            // Update button text and icon based on state
            if (epaCase.classList.contains("hidden")) {
                epaButton.innerHTML = 'View Case Study <i class="fas fa-arrow-right"></i>';
            } else {
                epaButton.innerHTML = 'Hide Case Study <i class="fas fa-arrow-up"></i>';
            }
        });
    }
    
    // =====================================
    // VOICERA54 BUTTON
    // =====================================
    const voiceraButton = document.getElementById("voiceraButton");
    const voiceraCase = document.getElementById("voiceraCase");

    if (voiceraButton && voiceraCase) {
        voiceraButton.addEventListener("click", function() {
            // Toggle hidden class on case study
            voiceraCase.classList.toggle("hidden");
            
            // Update button text and icon based on state
            if (voiceraCase.classList.contains("hidden")) {
                voiceraButton.innerHTML = 'View Case Study <i class="fas fa-arrow-right"></i>';
            } else {
                voiceraButton.innerHTML = 'Hide Case Study <i class="fas fa-arrow-up"></i>';
            }
        });
    }
    
});


/* ===================================== */
/* SMOOTH SCROLLING FOR NAVIGATION */
/* ===================================== */
/* 
   Replaces default jump-to-anchor behavior
   Provides smooth animated scrolling
   Maintains accessibility
*/

document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    // Add click event to each navigation link
    anchor.addEventListener('click', function (e) {
        // Prevent default anchor jump
        e.preventDefault();
        
        // Get the target element from href attribute
        const target = document.querySelector(this.getAttribute('href'));
        
        // Scroll smoothly to target if it exists
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',  // Enable smooth animation
                block: 'start'        // Align to top of viewport
            });
        }
    });
});


/* ===================================== */
/* SCROLL REVEAL ANIMATIONS */
/* ===================================== */
/* 
   Fades in sections as they enter viewport
   Uses Intersection Observer for performance
   Adds visual interest during scrolling
*/

// Create Intersection Observer instance
const observer = new IntersectionObserver((entries) => {
    // Loop through all observed elements
    entries.forEach(entry => {
        // Check if element is visible in viewport
        if (entry.isIntersecting) {
            // Make element fully visible and reset position
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { 
    threshold: 0.1  // Trigger when 10% of element is visible
});

// Apply observer to all content sections
document.querySelectorAll('.container').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
});


/* ===================================== */
/* CONSOLE MESSAGE (Developer Info) */
/* ===================================== */
console.log('Portfolio loaded — Akor Stephen Tarveshima | AI Engineer');