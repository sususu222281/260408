document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal, .fade-in');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Once visible, stop observing
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => revealObserver.observe(el));
    
    // 2. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 3. Registration Form Handling
    const regForm = document.getElementById('registration-form');
    const formMessage = document.getElementById('form-message');
    
    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data (for demonstration)
            const formData = new FormData(regForm);
            const data = Object.fromEntries(formData.entries());
            console.log('Registration Data:', data);
            
            // Simulate API call
            const submitBtn = regForm.querySelector('button');
            submitBtn.disabled = true;
            submitBtn.textContent = '傳送中...';
            
            setTimeout(() => {
                regForm.classList.add('hidden');
                formMessage.classList.remove('hidden');
                formMessage.style.display = 'block';
                formMessage.style.padding = '20px';
                formMessage.style.background = 'var(--color-black)';
                formMessage.style.color = 'white';
                formMessage.style.marginTop = '20px';
                formMessage.style.border = 'var(--border-width) solid white';
                
                // Add success animation
                formMessage.classList.add('fade-in', 'is-visible');
            }, 1000);
        });
    }

    // 4. Header Dynamic Style
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            header.style.padding = '5px 0';
        } else {
            header.style.boxShadow = 'none';
            header.style.padding = '0';
        }
    });
});
