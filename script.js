// Function to handle the scroll animation
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150; // Distance in px before it triggers

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

// Listen for scroll events
window.addEventListener('scroll', reveal);

// Trigger once on load to show elements already in view
reveal();
// Project carousel functionality

const track = document.querySelector('.project-track');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

let index = 0;

nextBtn.addEventListener('click', () => {
    const cardWidth = document.querySelector('.project-card').offsetWidth + 30; // card + gap
    const maxIndex = track.children.length - 1;

    if (index < maxIndex) {
        index++;
        track.style.transform = `translateX(-${index * cardWidth}px)`;
    }
});

prevBtn.addEventListener('click', () => {
    const cardWidth = document.querySelector('.project-card').offsetWidth + 30;
    if (index > 0) {
        index--;
        track.style.transform = `translateX(-${index * cardWidth}px)`;
    }
});
const scrollBtn = document.getElementById("scrollToTop");

// When the user scrolls down 300px from the top, show the button
window.onscroll = function () {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
};

// When the user clicks on the button, scroll to the top of the document
scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
window.addEventListener('resize', () => {
    if (window.innerWidth < 768) {
        document.querySelector('.project-track').style.transform = 'translateX(0px)';
        counter = 0; // Reset your card counter
    }
});

// Initialize EmailJS with your Public Key
(function () {
    emailjs.init("fOJUjwgjxwMyVRc50");
})();

// Handle the Form Submission
window.onload = function () {
    const contactForm = document.getElementById('contact-form');
    const btn = document.getElementById('submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            btn.innerText = 'Sending...';
            btn.disabled = true; // Prevent multiple clicks

            emailjs.sendForm('service_6t8cg3d', 'template_v9g23f3', this)
                .then(function () {

                    btn.innerText = '✔ Message Sent!';
                    btn.style.backgroundColor = '#0e9169'; // Changes button to Green
                    // 3. Reset button after 3 seconds
                    setTimeout(() => {
                        btn.innerText = 'Send Message';
                        btn.style.backgroundColor = ''; // Back to original color
                        btn.disabled = false;
                    }, 3000);
                    contactForm.reset();
                }, function (error) {
                    alert('Failed to send... ' + JSON.stringify(error));
                    btn.innerText = 'Send Message';
                    btn.disabled = false;
                });
        });
    }
};
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    // This adds/removes the "active" class we made in the CSS
    navMenu.classList.toggle('active');
});

// Close the menu when a link is clicked (optional but good UX)
document.querySelectorAll('.navbar ul li a').forEach(n => n.addEventListener('click', () => {
    navMenu.classList.remove('active');
}));