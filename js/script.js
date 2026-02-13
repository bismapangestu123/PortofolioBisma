// ==================== Smooth Scrolling ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== Thank You Message ==================== 
function showThankYou() {
    const thankYouMessage = document.getElementById('thankYouMessage');
    thankYouMessage.style.display = 'block';
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        thankYouMessage.style.display = 'none';
    }, 5000);
}

// ==================== Form Submission ==================== 
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        const nama = document.getElementById('nama').value;
        const email = document.getElementById('email').value;
        const pesan = document.getElementById('pesan').value;
        
        // Validasi
        if (nama.trim() && email.trim() && pesan.trim()) {
            // Tampilkan alert sukses
            alert(`Terima kasih ${nama}! Pesan Anda telah dikirim. Kami akan menghubungi Anda di ${email}`);
            
            // Reset form
            contactForm.reset();
        } else {
            alert('Mohon lengkapi semua field!');
        }
    });
}

// ==================== Scroll Reveal Animation ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe semua sections
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// ==================== Active Navigation Link ==================== 
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('.section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== Skill Progress Animation ==================== 
const animateSkills = () => {
    const skillProgresss = document.querySelectorAll('.skill-progress');
    
    skillProgresss.forEach(progress => {
        const width = progress.style.width;
        progress.style.width = '0';
        
        setTimeout(() => {
            progress.style.width = width;
        }, 100);
    });
};

// Trigger skills animation when skills section is visible
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateSkills();
            skillsObserver.unobserve(skillsSection);
        }
    });
    
    skillsObserver.observe(skillsSection);
}

// ==================== Console Welcome Message ==================== 
console.log('%cSelamat datang di Portofolio Saya!', 'font-size: 20px; color: #667eea; font-weight: bold;');
console.log('%cTerima kasih sudah berkunjung 😊', 'font-size: 14px; color: #764ba2;');
