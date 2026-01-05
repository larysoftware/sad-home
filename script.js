// Mobile Menu Toggle
(function() {
    'use strict';
    
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)');
    
    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            const isActive = nav.classList.toggle('active');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isActive);
            
            // Prevent body scroll when menu is open
            if (isActive) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a link (but not dropdown toggle)
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Don't close menu if clicking dropdown toggle
                if (!link.classList.contains('dropdown-toggle')) {
                    nav.classList.remove('active');
                    hamburger.classList.remove('active');
                    hamburger.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                }
            });
        });
        
        // Close menu when clicking on dropdown links
        const dropdownLinks = document.querySelectorAll('.dropdown-link');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = nav.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger && nav.classList.contains('active')) {
                nav.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    }
})();

// Dropdown Menu Toggle
(function() {
    'use strict';
    
    const dropdownToggle = document.getElementById('servicesDropdown');
    const dropdownMenu = dropdownToggle ? dropdownToggle.nextElementSibling : null;
    const dropdownItem = dropdownToggle ? dropdownToggle.closest('.nav-item-dropdown') : null;
    
    if (dropdownToggle && dropdownMenu && dropdownItem) {
        // Toggle dropdown on click
        dropdownToggle.addEventListener('click', function(e) {
            e.preventDefault();
            const isActive = dropdownItem.classList.toggle('active');
            dropdownToggle.setAttribute('aria-expanded', isActive);
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(event) {
            if (!dropdownItem.contains(event.target)) {
                dropdownItem.classList.remove('active');
                dropdownToggle.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Close dropdown on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && dropdownItem.classList.contains('active')) {
                dropdownItem.classList.remove('active');
                dropdownToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
})();

// Smooth Scroll for Anchor Links
(function() {
    'use strict';
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#' || href === '') {
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
})();

// Active Navigation Link Highlighting
(function() {
    'use strict';
    
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveLink() {
        const scrollPosition = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Update on scroll
    window.addEventListener('scroll', updateActiveLink);
    
    // Update on page load
    updateActiveLink();
})();

// Form Validation and Submission
(function() {
    'use strict';
    
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const submitBtn = document.getElementById('submitBtn');
    
    if (!contactForm) return;
    
    // Field validation functions
    function validateName(name) {
        if (!name || name.trim().length < 2) {
            return 'Imię i nazwisko musi mieć co najmniej 2 znaki';
        }
        return '';
    }
    
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            return 'Podaj poprawny adres email';
        }
        return '';
    }
    
    function validatePhone(phone) {
        const phoneRegex = /^[\d\s\+\-\(\)]{9,}$/;
        const digitsOnly = phone.replace(/\D/g, '');
        if (!phone || digitsOnly.length < 9) {
            return 'Podaj poprawny numer telefonu (minimum 9 cyfr)';
        }
        return '';
    }
    
    function validateMessage(message) {
        if (!message || message.trim().length < 10) {
            return 'Wiadomość musi mieć co najmniej 10 znaków';
        }
        return '';
    }
    
    // Real-time validation
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const messageError = document.getElementById('messageError');
    
    function validateField(input, errorElement, validator) {
        const value = input.value;
        const error = validator(value);
        
        if (error) {
            input.classList.add('error');
            errorElement.textContent = error;
            return false;
        } else {
            input.classList.remove('error');
            errorElement.textContent = '';
            return true;
        }
    }
    
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            validateField(nameInput, nameError, validateName);
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            validateField(emailInput, emailError, validateEmail);
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            validateField(phoneInput, phoneError, validatePhone);
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('blur', function() {
            validateField(messageInput, messageError, validateMessage);
        });
    }
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous messages
        formMessage.className = 'form-message';
        formMessage.textContent = '';
        
        // Validate all fields
        const isNameValid = validateField(nameInput, nameError, validateName);
        const isEmailValid = validateField(emailInput, emailError, validateEmail);
        const isPhoneValid = validateField(phoneInput, phoneError, validatePhone);
        const isMessageValid = validateField(messageInput, messageError, validateMessage);
        
        if (!isNameValid || !isEmailValid || !isPhoneValid || !isMessageValid) {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Proszę poprawić błędy w formularzu.';
            formMessage.setAttribute('role', 'alert');
            return;
        }
        
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.textContent = 'Wysyłanie...';
        
        // Prepare form data
        const formData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            message: messageInput.value.trim()
        };
        
        // Simulate form submission (replace with actual API call)
        setTimeout(function() {
            // Success message
            formMessage.className = 'form-message success';
            formMessage.textContent = 'Wiadomość została wysłana pomyślnie. Skontaktujemy się z Tobą wkrótce.';
            formMessage.setAttribute('role', 'alert');
            
            // Reset form
            contactForm.reset();
            nameInput.classList.remove('error');
            emailInput.classList.remove('error');
            phoneInput.classList.remove('error');
            messageInput.classList.remove('error');
            
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = 'Wyślij wiadomość';
            
            // Scroll to message
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Clear message after 5 seconds
            setTimeout(function() {
                formMessage.className = 'form-message';
                formMessage.textContent = '';
            }, 5000);
            
            // In production, replace the setTimeout above with actual API call:
            /*
            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    formMessage.className = 'form-message success';
                    formMessage.textContent = 'Wiadomość została wysłana pomyślnie.';
                    contactForm.reset();
                } else {
                    throw new Error(data.message || 'Wystąpił błąd');
                }
            })
            .catch(error => {
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Wystąpił błąd podczas wysyłania wiadomości. Spróbuj ponownie.';
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Wyślij wiadomość';
            });
            */
        }, 1000);
    });
})();

// Header Scroll Effect (optional enhancement)
(function() {
    'use strict';
    
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
})();

// Lazy Loading Images (if needed in future)
(function() {
    'use strict';
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(function(img) {
            imageObserver.observe(img);
        });
    }
})();

// Accessibility: Keyboard Navigation
(function() {
    'use strict';
    
    // Close mobile menu on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const nav = document.getElementById('nav');
            const hamburger = document.getElementById('hamburger');
            
            if (nav && nav.classList.contains('active')) {
                nav.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
                hamburger.focus();
            }
        }
    });
})();

// Testimonials Carousel
(function() {
    'use strict';
    
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    
    if (!track || !prevBtn || !nextBtn) return;
    
    const testimonials = track.querySelectorAll('.testimonial-card');
    const totalSlides = testimonials.length;
    let currentSlide = 0;
    
    // Get number of visible cards based on screen size
    function getVisibleCards() {
        const width = window.innerWidth;
        if (width <= 768) return 1; // Mobile: 1 card
        if (width <= 992) return 2; // Tablet: 2 cards
        return 4; // Desktop: 4 cards
    }
    
    let visibleCards = getVisibleCards();
    
    // Update visible cards on resize
    window.addEventListener('resize', function() {
        const newVisibleCards = getVisibleCards();
        if (newVisibleCards !== visibleCards) {
            visibleCards = newVisibleCards;
            // Reset to first slide group
            currentSlide = 0;
            updateCarousel();
            updateDots();
        }
    });
    
    // Calculate total slide groups
    function getTotalSlideGroups() {
        return Math.max(1, totalSlides - visibleCards + 1);
    }
    
    // Create dots based on slide groups
    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        
        const totalGroups = getTotalSlideGroups();
        for (let i = 0; i < totalGroups; i++) {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Przejdź do grupy opinii ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }
    
    function updateDots() {
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        const totalGroups = getTotalSlideGroups();
        
        // Recreate dots if number changed
        if (dots.length !== totalGroups) {
            createDots();
            return;
        }
        
        dots.forEach((dot, index) => {
            if (index === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    // Update carousel position
    function updateCarousel() {
        // Calculate exact percentage per card including gap
        // Each card takes (100% / visibleCards) plus its share of gaps
        const container = track.parentElement;
        if (!container) return;
        
        const containerWidth = container.offsetWidth;
        const gapValue = parseFloat(getComputedStyle(track).gap) || 16;
        const totalGaps = gapValue * (visibleCards - 1);
        const availableWidth = containerWidth - totalGaps;
        const cardWidth = availableWidth / visibleCards;
        const cardWidthPercent = (cardWidth / containerWidth) * 100;
        const gapPercent = (gapValue / containerWidth) * 100;
        const stepPercent = cardWidthPercent + gapPercent;
        
        const translateX = -currentSlide * stepPercent;
        track.style.transform = `translateX(${translateX}%)`;
        
        updateDots();
        
        // Update button states
        const totalGroups = getTotalSlideGroups();
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide >= totalGroups - 1;
    }
    
    // Go to specific slide group
    function goToSlide(slideIndex) {
        const totalGroups = getTotalSlideGroups();
        if (slideIndex < 0 || slideIndex >= totalGroups) return;
        currentSlide = slideIndex;
        updateCarousel();
    }
    
    // Next slide group
    function nextSlide() {
        const totalGroups = getTotalSlideGroups();
        if (currentSlide < totalGroups - 1) {
            currentSlide++;
            updateCarousel();
        }
    }
    
    // Previous slide group
    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateCarousel();
        }
    }
    
    // Event listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Keyboard navigation
    track.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
    
    // Auto-play (optional - can be disabled)
    let autoPlayInterval;
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            const totalGroups = getTotalSlideGroups();
            if (currentSlide < totalGroups - 1) {
                nextSlide();
            } else {
                goToSlide(0);
            }
        }, 5000); // Change slide every 5 seconds
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }
    
    // Pause on hover
    const carousel = track.closest('.testimonials-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
    }
    
    // Initialize
    createDots();
    updateCarousel();
    startAutoPlay();
    
    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    track.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
})();

// Video Modal
(function() {
    'use strict';
    
    const playButton = document.getElementById('playVideoBtn');
    const videoModal = document.getElementById('videoModal');
    const videoModalOverlay = document.getElementById('videoModalOverlay');
    const videoModalClose = document.getElementById('videoModalClose');
    const videoContainer = document.getElementById('videoContainer');
    
    const youtubeVideoId = 'Ml8sCJnypZc';
    const youtubeEmbedUrl = `https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&rel=0`;
    
    if (!playButton || !videoModal) return;
    
    function openVideoModal() {
        if (!videoContainer.querySelector('iframe')) {
            const iframe = document.createElement('iframe');
            iframe.src = youtubeEmbedUrl;
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            iframe.allowFullscreen = true;
            iframe.setAttribute('frameborder', '0');
            videoContainer.appendChild(iframe);
        }
        
        videoModal.classList.add('active');
        videoModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
    
    function closeVideoModal() {
        videoModal.classList.remove('active');
        videoModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        
        // Remove iframe to stop video playback
        const iframe = videoContainer.querySelector('iframe');
        if (iframe) {
            iframe.src = '';
            iframe.remove();
        }
    }
    
    playButton.addEventListener('click', openVideoModal);
    
    if (videoModalOverlay) {
        videoModalOverlay.addEventListener('click', closeVideoModal);
    }
    
    if (videoModalClose) {
        videoModalClose.addEventListener('click', closeVideoModal);
    }
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });
})();

// FAQ Accordion
(function() {
    'use strict';
    
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            // Close all other items
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== this) {
                    const otherItem = otherQuestion.closest('.faq-item');
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isExpanded) {
                this.setAttribute('aria-expanded', 'false');
                faqItem.classList.remove('active');
            } else {
                this.setAttribute('aria-expanded', 'true');
                faqItem.classList.add('active');
            }
        });
    });
})();

// Expand FAQ from hash on page load
(function() {
    'use strict';
    
    function expandFaqFromHash() {
        const hash = window.location.hash;
        if (hash && hash.startsWith('#faq-')) {
            const faqId = hash.substring(1); // Remove #
            const faqItem = document.getElementById(faqId);
            
            if (faqItem) {
                // Scroll to FAQ item
                setTimeout(() => {
                    const headerHeight = document.getElementById('header')?.offsetHeight || 0;
                    const elementPosition = faqItem.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }, 100);
                
                // Expand FAQ item
                const question = faqItem.querySelector('.faq-question');
                const isExpanded = faqItem.classList.contains('active');
                
                if (!isExpanded && question) {
                    // Close all other items
                    document.querySelectorAll('.faq-item').forEach(item => {
                        item.classList.remove('active');
                        const q = item.querySelector('.faq-question');
                        if (q) q.setAttribute('aria-expanded', 'false');
                    });
                    
                    // Expand target item
                    faqItem.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                }
            }
        }
    }
    
    // Run on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', expandFaqFromHash);
    } else {
        expandFaqFromHash();
    }
    
    // Also run on hash change
    window.addEventListener('hashchange', expandFaqFromHash);
})();

// Phone Form Submission
(function() {
    'use strict';
    
    const phoneForm = document.getElementById('phoneForm');
    const formMessage = document.getElementById('formMessage');
    
    if (phoneForm) {
        phoneForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const phoneInput = document.getElementById('phoneNumber');
            const phoneNumber = phoneInput.value.trim();
            
            // Reset message
            formMessage.className = 'form-message';
            formMessage.textContent = '';
            formMessage.style.display = 'none';
            phoneInput.classList.remove('error');
            
            // Basic validation
            if (!phoneNumber) {
                phoneInput.classList.add('error');
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Proszę podać numer telefonu';
                formMessage.style.display = 'block';
                return;
            }
            
            // Simple phone validation (at least 9 digits)
            const phoneDigits = phoneNumber.replace(/\D/g, '');
            if (phoneDigits.length < 9) {
                phoneInput.classList.add('error');
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Numer telefonu jest za krótki';
                formMessage.style.display = 'block';
                return;
            }
            
            // Here you would normally send the data to a server
            // For now, we'll just show a success message
            formMessage.className = 'form-message success';
            formMessage.textContent = 'Dziękujemy! Skontaktujemy się z Tobą wkrótce.';
            formMessage.style.display = 'block';
            
            // Reset form
            phoneInput.value = '';
            
            // Scroll to message
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }
})();

// Contact Form Validation and Submission
(function() {
    'use strict';
    
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    const formStatus = document.getElementById('contactFormStatus');
    const submitBtn = document.getElementById('submitBtn');
    const errors = {};
    
    function validateField(name, value) {
        const errorElement = document.getElementById(name + 'Error');
        let error = '';
        
        switch(name) {
            case 'name':
                if (!value || value.trim().length < 2) {
                    error = 'Imię i nazwisko musi mieć co najmniej 2 znaki';
                }
                break;
                
            case 'email':
                if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    error = 'Podaj poprawny adres email';
                }
                break;
                
            case 'phone':
                const phoneDigits = value.replace(/\s/g, '');
                if (!value || value.trim().length === 0) {
                    error = 'Numer telefonu jest wymagany';
                } else if (!/^\d{9}$/.test(phoneDigits)) {
                    error = 'Podaj poprawny numer telefonu (9 cyfr)';
                }
                break;
                
            case 'message':
                if (!value || value.trim().length < 10) {
                    error = 'Wiadomość musi mieć co najmniej 10 znaków';
                }
                break;
                
            case 'consent':
                const consentCheckbox = contactForm.querySelector('[name="consent"]');
                if (!consentCheckbox || !consentCheckbox.checked) {
                    error = 'Musisz wyrazić zgodę na przetwarzanie danych osobowych';
                }
                break;
        }
        
        if (errorElement) {
            errorElement.textContent = error;
            errorElement.style.display = error ? 'block' : 'none';
        }
        
        if (error) {
            errors[name] = error;
        } else {
            delete errors[name];
        }
        
        // Add/remove error class to input
        const input = contactForm.querySelector('[name="' + name + '"]');
        if (input) {
            if (error) {
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        }
        
        return !error;
    }
    
    function validateForm() {
        const formData = new FormData(contactForm);
        let isValid = true;
        
        ['name', 'email', 'phone', 'message', 'consent'].forEach(field => {
            if (field === 'consent') {
                if (!validateField(field, '')) {
                    isValid = false;
                }
            } else {
                const value = formData.get(field) || '';
                if (!validateField(field, value)) {
                    isValid = false;
                }
            }
        });
        
        return isValid;
    }
    
    function showStatus(type, message) {
        if (!formStatus) return;
        
        formStatus.className = 'form-status ' + type;
        formStatus.innerHTML = '<span>' + (type === 'success' ? '✓' : '✕') + '</span><p>' + message + '</p>';
        formStatus.style.display = 'flex';
        
        // Scroll to status
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    function resetForm() {
        contactForm.reset();
        ['name', 'email', 'phone', 'message', 'consent'].forEach(field => {
            const errorElement = document.getElementById(field + 'Error');
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.style.display = 'none';
            }
            const input = contactForm.querySelector('[name="' + field + '"]');
            if (input) {
                input.classList.remove('error');
            }
        });
        if (formStatus) {
            formStatus.style.display = 'none';
        }
    }
    
    // Real-time validation
    contactForm.addEventListener('input', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            if (e.target.type === 'checkbox') {
                validateField(e.target.name, '');
            } else {
                validateField(e.target.name, e.target.value);
            }
        }
    });
    
    contactForm.addEventListener('change', function(e) {
        if (e.target.type === 'checkbox' && e.target.name === 'consent') {
            validateField(e.target.name, '');
        }
    });
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            showStatus('error', 'Proszę poprawić błędy w formularzu.');
            return;
        }
        
        // Disable submit button
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Wysyłanie...';
        }
        
        // Simulate form submission (without API)
        setTimeout(function() {
            // Show success message
            showStatus('success', 'Wiadomość została wysłana pomyślnie.');
            
            // Reset form after 2 seconds
            setTimeout(function() {
                resetForm();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Wyślij wiadomość';
                }
            }, 2000);
        }, 1000);
    });
})();

// News Category Filter
(function() {
    'use strict';
    
    const categoryButtons = document.querySelectorAll('.category-btn');
    const newsCards = document.querySelectorAll('.news-card');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter news cards
            newsCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
})();

// Console message for developers
console.log('%cMecenaso.pl', 'color: #336965; font-size: 20px; font-weight: bold;');
console.log('%cProfesjonalne odzyskiwanie długów', 'color: #2b6992; font-size: 12px;');

