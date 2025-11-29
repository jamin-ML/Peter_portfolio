// =======================
// Mobile Nav Toggle
// =======================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// =======================
// Smooth scrolling
// =======================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// =======================
// Contact Form
// =======================
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    alert(`Thank you, ${name}! Your message has been sent.`);
    contactForm.reset();
});

// =======================
// Typewriter Effect
// =======================
function typeWriter(element, text, speed = 40) {
    let i = 0;
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

document.addEventListener("DOMContentLoaded", () => {
    const title = document.getElementById("typing-title");
    const desc = document.getElementById("typing-desc");

    typeWriter(title, "Hi, I'm Peter Kepyegon", 45);

    setTimeout(() => {
        typeWriter(desc, "A passionate Computer Science student and software developer building solutions that solve real-world problems.", 25);
    }, 1500);
});
function animateSkills() {
    const skills = document.querySelectorAll('.skill-progress');
    const triggerBottom = window.innerHeight * 0.9;

    skills.forEach(skill => {
        const skillTop = skill.getBoundingClientRect().top;
        if (skillTop < triggerBottom) {
            skill.style.width = skill.dataset.width;
        }
    });
}

window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);
