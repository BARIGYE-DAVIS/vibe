// Basewood Consults - Global JavaScript Functions

class BasewoodSite {
  constructor() {
    this.init();
  }

  init() {
    this.setupScrollAnimations();
    this.setupSmoothScrolling();
    this.setupHeroSlideshow();
    this.setupFloatingWidgets();
    this.setupMobileMenu();
    this.setupFormValidation();
  }

  // Scroll-triggered animations
  setupScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
      observer.observe(el);
    });
  }

  // Smooth scrolling for anchor links
  setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // Hero slideshow functionality
  setupHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    
    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });
    };

    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    };

    // Initialize first slide
    showSlide(0);

    // Auto-advance slides every 6 seconds
    setInterval(nextSlide, 6000);

    // Keyboard navigation for accessibility
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && document.activeElement.closest('.hero')) {
        currentSlide = currentSlide > 0 ? currentSlide - 1 : slides.length - 1;
        showSlide(currentSlide);
      } else if (e.key === 'ArrowRight' && document.activeElement.closest('.hero')) {
        nextSlide();
      }
    });
  }

  // Enhanced Mobile Menu Setup
  setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuToggle && mobileMenu) {
      let isMenuOpen = false;

      // Create hamburger icon HTML
      menuToggle.innerHTML = `
        <span class="hamburger">
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
        </span>
      `;

      // Add CSS styles for hamburger animation
      if (!document.getElementById('mobile-menu-styles')) {
        const styles = document.createElement('style');
        styles.id = 'mobile-menu-styles';
        styles.textContent = `
          .hamburger {
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            width: 24px;
            height: 20px;
            cursor: pointer;
          }
          
          .hamburger-line {
            width: 100%;
            height: 3px;
            background-color: var(--color-text);
            border-radius: 2px;
            transition: all 0.3s ease;
            transform-origin: center;
          }
          
          .hamburger.active .hamburger-line:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
          }
          
          .hamburger.active .hamburger-line:nth-child(2) {
            opacity: 0;
            transform: translateX(-10px);
          }
          
          .hamburger.active .hamburger-line:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
          }
          
          #mobile-menu {
            max-height: 0;
            overflow: hidden;
            transition: all 0.3s ease;
            background: white;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          }
          
          #mobile-menu.active {
            max-height: 400px;
            padding: 20px;
          }
          
          #mobile-menu.active a {
            opacity: 1;
            transform: translateY(0);
          }
          
          #mobile-menu a {
            opacity: 0;
            transform: translateY(-10px);
            transition: all 0.3s ease;
            display: block;
            padding: 12px 0;
            color: var(--color-text);
            text-decoration: none;
            font-weight: 500;
            border-bottom: 1px solid #f0f0f0;
          }
          
          #mobile-menu a:hover {
            color: var(--color-accent);
            padding-left: 10px;
          }
          
          #mobile-menu a:last-child {
            border-bottom: none;
          }
          
          #mobile-menu .btn {
            margin-top: 15px;
            width: 100%;
            text-align: center;
            opacity: 0;
            transform: translateY(-10px);
            transition: all 0.3s ease 0.2s;
          }
          
          #mobile-menu.active .btn {
            opacity: 1;
            transform: translateY(0);
          }
        `;
        document.head.appendChild(styles);
      }

      // Toggle menu function
      const toggleMenu = () => {
        isMenuOpen = !isMenuOpen;
        const hamburger = menuToggle.querySelector('.hamburger');
        
        if (isMenuOpen) {
          mobileMenu.classList.add('active');
          hamburger.classList.add('active');
          menuToggle.setAttribute('aria-expanded', 'true');
          menuToggle.setAttribute('aria-label', 'Close menu');
          document.body.style.overflow = 'hidden'; // Prevent scroll when menu is open
        } else {
          mobileMenu.classList.remove('active');
          hamburger.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.setAttribute('aria-label', 'Open menu');
          document.body.style.overflow = ''; // Restore scroll
        }
      };

      // Menu toggle click event
      menuToggle.addEventListener('click', toggleMenu);

      // Close menu when clicking on links
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          if (isMenuOpen) {
            toggleMenu();
          }
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (isMenuOpen && !menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
          toggleMenu();
        }
      });

      // Close menu on escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen) {
          toggleMenu();
        }
      });

      // Close menu on window resize (if user rotates device)
      window.addEventListener('resize', () => {
        if (window.innerWidth > 992 && isMenuOpen) { // Bootstrap lg breakpoint
          toggleMenu();
        }
      });

      // Set initial ARIA attributes
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
      menuToggle.setAttribute('aria-controls', 'mobile-menu');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  }

  // Floating widgets functionality
  setupFloatingWidgets() {
    // WhatsApp button
    const whatsappBtn = document.getElementById('whatsapp-btn');
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', () => {
        window.open('https://wa.me/256772509108', '_blank');
      });
    }

    // Enroll button
    const enrollBtn = document.getElementById('enroll-btn');
    if (enrollBtn) {
      enrollBtn.addEventListener('click', () => {
        window.location.href = 'enroll.html';
      });
    }

    // AI Chatbot button
    const chatbotBtn = document.getElementById('chatbot-btn');
    if (chatbotBtn) {
      chatbotBtn.addEventListener('click', () => {
        this.toggleChatbot();
      });
    }
  }

  // Simple chatbot modal
  toggleChatbot() {
    let chatModal = document.getElementById('chatbot-modal');
    
    if (!chatModal) {
      chatModal = this.createChatbotModal();
      document.body.appendChild(chatModal);
    }
    
    if (chatModal.style.display === 'block') {
      chatModal.style.display = 'none';
      document.body.style.overflow = '';
    } else {
      chatModal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  }

  createChatbotModal() {
    const modal = document.createElement('div');
    modal.id = 'chatbot-modal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      z-index: 1000;
      display: none;
      padding: 20px;
      box-sizing: border-box;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100%;
      max-width: 450px;
      height: 80%;
      max-height: 600px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.15);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    `;

    modalContent.innerHTML = `
      <div style="padding: 20px; border-bottom: 1px solid #eee; background: var(--color-accent); color: white; display: flex; justify-content: space-between; align-items: center;">
        <h3 style="margin: 0; color: white;">Basewood Assistant</h3>
        <button id="close-chatbot" style="background: none; border: none; color: white; font-size: 24px; cursor: pointer; padding: 5px;">&times;</button>
      </div>
      <div style="padding: 20px; flex: 1; overflow-y: auto;">
        <div style="margin-bottom: 15px;">
          <strong>Welcome to Basewood Consults!</strong><br>
          I can help you with information about our programs, enrollment process, and answer any questions.
        </div>
        <div style="margin-bottom: 15px;">
          <strong>Popular Questions:</strong><br>
          • What programs do you offer?<br>
          • How do I enroll?<br>
          • What are the fees?<br>
          • Course schedules and duration?<br>
          • Corporate training options?
        </div>
        <div id="chat-messages" style="min-height: 200px; border: 1px solid #eee; border-radius: 8px; padding: 15px; margin: 15px 0; background: #f9f9f9;">
          <div style="color: var(--color-accent); font-weight: 600;">Assistant:</div>
          <div style="margin-top: 5px;">Hello! How can I help you today? Feel free to ask about our programs or use our contact form for detailed inquiries.</div>
        </div>
      </div>
      <div style="padding: 20px; border-top: 1px solid #eee;">
        <div style="display: flex; gap: 10px;">
          <input type="text" id="chat-input" placeholder="Type your question..." 
                 style="flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;">
          <button id="send-chat" style="padding: 10px 15px; background: var(--color-accent); color: white; border: none; border-radius: 6px; cursor: pointer;">Send</button>
        </div>
        <div style="margin-top: 10px; text-align: center;">
          <small style="color: var(--color-muted);">For detailed assistance, please use our <a href="contact.html" style="color: var(--color-accent);">contact form</a></small>
        </div>
      </div>
    `;

    modal.appendChild(modalContent);

    // Add event listeners
    modal.querySelector('#close-chatbot').addEventListener('click', () => {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    });

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
      }
    });

    // Simple chat functionality
    const chatInput = modal.querySelector('#chat-input');
    const sendBtn = modal.querySelector('#send-chat');
    const chatMessages = modal.querySelector('#chat-messages');

    const sendMessage = () => {
      const message = chatInput.value.trim();
      if (!message) return;

      // Add user message
      const userMessage = document.createElement('div');
      userMessage.style.cssText = 'margin: 10px 0; padding: 10px; background: var(--color-accent); color: white; border-radius: 8px; text-align: right;';
      userMessage.innerHTML = `<strong>You:</strong><br>${message}`;
      chatMessages.appendChild(userMessage);

      // Clear input
      chatInput.value = '';

      // Simulate assistant response
      setTimeout(() => {
        const responses = [
          "Thank you for your question! For detailed information about our programs, please visit our qualifications page or contact our admissions team at +256 772 509 108.",
          "I'd be happy to help! For enrollment assistance, please use our enrollment form or speak with our admissions director. You can also call us directly.",
          "Great question! Our programs are designed for working professionals. For specific details about scheduling and fees, please contact our team for a personalized consultation.",
          "I understand you're interested in our services. For the most accurate and up-to-date information, I recommend speaking with our education consultants. They can provide detailed guidance based on your specific needs."
        ];
        
        const response = responses[Math.floor(Math.random() * responses.length)];
        const assistantMessage = document.createElement('div');
        assistantMessage.style.cssText = 'margin: 10px 0; padding: 10px; background: #f0f0f0; border-radius: 8px;';
        assistantMessage.innerHTML = `<strong style="color: var(--color-accent);">Assistant:</strong><br>${response}`;
        chatMessages.appendChild(assistantMessage);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1000);

      // Scroll to bottom
      chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });

    return modal;
  }

  // Form validation
  setupFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        if (!this.validateForm(form)) {
          e.preventDefault();
        }
      });
    });
  }

  validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        this.showFieldError(field, 'This field is required');
        isValid = false;
      } else {
        this.clearFieldError(field);
      }
      
      // Email validation
      if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
          this.showFieldError(field, 'Please enter a valid email address');
          isValid = false;
        }
      }
    });
    
    return isValid;
  }

  showFieldError(field, message) {
    this.clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.style.cssText = 'color: #e74c3c; font-size: 14px; margin-top: 5px;';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
    field.style.borderColor = '#e74c3c';
  }

  clearFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
      existingError.remove();
    }
    field.style.borderColor = '#E6E9E9';
  }
}

// Initialize the site when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new BasewoodSite();
});

// Utility functions
const utils = {
  // Format date for display
  formatDate: (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  },

  // Debounce function for performance
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Show notification
  showNotification: (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 20px;
      background: ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
      color: white;
      border-radius: 6px;
      z-index: 9999;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      max-width: 300px;
      font-size: 14px;
      line-height: 1.4;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Slide in animation
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 300);
    }, 5000);
  }
};