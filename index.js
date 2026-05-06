// Smooth Scroll
document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {
    anchor.addEventListener('click', 
    function(e) {
        e.preventDefault();
        document.querySelector(
            this.getAttribute('href')
        ).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Button Click Animation
document.querySelectorAll('a').forEach(
    button => {
    button.addEventListener('click', 
    function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// WhatsApp Float Button
window.onscroll = function() {
    let btn = document.getElementById(
        'whatsapp-float');
    if (btn) {
        if (document.documentElement
            .scrollTop > 300) {
            btn.style.display = 'block';
        } else {
            btn.style.display = 'none';
        }
    }
};
// Rating System
let totalRatings = 0;
let totalScore = 0;

const stars = document.querySelectorAll('.star');
const message = document.getElementById(
    'rating-message');
const count = document.getElementById(
    'rating-count');

stars.forEach(star => {
    star.addEventListener('click', function() {
        const value = parseInt(
            this.getAttribute('data-value'));
        
        totalRatings++;
        totalScore += value;
        
        // Highlight stars
        stars.forEach(s => {
            if(parseInt(s.getAttribute(
                'data-value')) <= value) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });

        // Show message
        if(value === 5) {
            message.textContent = 
            '🌟 Excellent! Thank you!';
        } else if(value === 4) {
            message.textContent = 
            '😊 Great! Thank you!';
        } else if(value === 3) {
            message.textContent = 
            '👍 Good! Thank you!';
        } else if(value === 2) {
            message.textContent = 
            '😐 We will improve!';
        } else {
            message.textContent = 
            '😔 Sorry! We will do better!';
        }

        // Update count
        let avg = (totalScore/totalRatings)
            .toFixed(1);
        count.textContent = 
            'Total Ratings: ' + totalRatings + 
            ' | Average: ' + avg + '⭐';
    });

    // Hover effect
    star.addEventListener('mouseover', 
    function() {
        const value = parseInt(
            this.getAttribute('data-value'));
        stars.forEach(s => {
            if(parseInt(s.getAttribute(
                'data-value')) <= value) {
                s.style.filter = 'grayscale(0%)';
            } else {
                s.style.filter = 
                    'grayscale(100%)';
            }
        });
    });
});