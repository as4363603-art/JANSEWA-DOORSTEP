document.addEventListener("DOMContentLoaded", () => {
    // Hide Loader
    const loader = document.getElementById('loader');
    if(loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => { loader.style.display = 'none'; }, 500);
        }, 600);
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Sticky Navbar
    const header = document.querySelector('header');
    if(header) {
        window.addEventListener('scroll', () => {
            if(window.scrollY > 50) {
                header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
            } else {
                header.style.boxShadow = 'var(--shadow)';
            }
        });
    }

    // Scroll to Top Button
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if(scrollTopBtn) {
        window.onscroll = function() {
            if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
                scrollTopBtn.style.display = "block";
            } else {
                scrollTopBtn.style.display = "none";
            }
        };
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-question');
    if(faqItems.length > 0) {
        faqItems.forEach(item => {
            item.addEventListener('click', () => {
                const answer = item.nextElementSibling;
                const icon = item.querySelector('i');
                
                // Close all other open items
                document.querySelectorAll('.faq-answer').forEach(ans => {
                    if(ans !== answer) {
                        ans.style.maxHeight = null;
                        ans.previousElementSibling.querySelector('i').className = 'fas fa-chevron-down';
                    }
                });

                if (answer.style.maxHeight) {
                    answer.style.maxHeight = null;
                    icon.className = 'fas fa-chevron-down';
                } else {
                    answer.style.maxHeight = answer.scrollHeight + "px";
                    icon.className = 'fas fa-chevron-up';
                }
            });
        });
    }

    // Testimonial Slider
    let slideIndex = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    if(slides.length > 0) {
        function showSlides() {
            slides.forEach(slide => slide.classList.remove('active'));
            slideIndex++;
            if (slideIndex > slides.length) {slideIndex = 1}
            slides[slideIndex - 1].classList.add('active');
            setTimeout(showSlides, 4000); // Change image every 4 seconds
        }
        showSlides();
    }

    // Form Validation (Booking & Contact)
    const forms = document.querySelectorAll('form');
    if(forms.length > 0) {
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                let valid = true;
                const requiredInputs = form.querySelectorAll('[required]');
                
                requiredInputs.forEach(input => {
                    const errorMsg = input.nextElementSibling;
                    if (!input.value.trim()) {
                        valid = false;
                        input.style.borderColor = 'red';
                        if(errorMsg && errorMsg.classList.contains('error-msg')) {
                            errorMsg.style.display = 'block';
                        }
                    } else {
                        input.style.borderColor = 'var(--primary-color)';
                        if(errorMsg && errorMsg.classList.contains('error-msg')) {
                            errorMsg.style.display = 'none';
                        }
                    }
                });

                if(valid) {
                    const submitBtn = form.querySelector('button[type="submit"]');
                    const originalText = submitBtn.innerText;
                    submitBtn.innerText = 'Processing...';
                    submitBtn.disabled = true;

                    setTimeout(() => {
                        alert('Form submitted successfully! Our agent will contact you soon.');
                        form.reset();
                        submitBtn.innerText = originalText;
                        submitBtn.disabled = false;
                    }, 1500);
                }
            });
        });
    }
});
