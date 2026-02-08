// ===================================
// Contact Form Handler
// ===================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearContactErrors();
        
        // Validate form
        if (validateContactForm()) {
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call (replace with actual API call)
            setTimeout(() => {
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success modal
                showContactSuccessModal(formData.email);
                
                // Reset form
                contactForm.reset();
                
                console.log('Contact form submitted:', formData);
            }, 1500);
        }
    });
}

function validateContactForm() {
    let isValid = true;
    
    // Name validation
    const name = document.getElementById('name');
    if (name.value.trim().length < 3) {
        showContactError(name, 'Please enter your full name (at least 3 characters)');
        isValid = false;
    }
    
    // Email validation
    const email = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        showContactError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone validation
    const phone = document.getElementById('phone');
    const phonePattern = /^[0-9]{10,11}$/;
    if (!phonePattern.test(phone.value.replace(/[\s-]/g, ''))) {
        showContactError(phone, 'Please enter a valid phone number (10-11 digits)');
        isValid = false;
    }
    
    // Subject validation
    const subject = document.getElementById('subject');
    if (!subject.value) {
        showContactError(subject, 'Please select a subject');
        isValid = false;
    }
    
    // Message validation
    const message = document.getElementById('message');
    if (message.value.trim().length < 10) {
        showContactError(message, 'Please enter a message (at least 10 characters)');
        isValid = false;
    }
    
    return isValid;
}

function showContactError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.textContent = message;
    }
}

function clearContactErrors() {
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });
}

function showContactSuccessModal(email) {
    const modal = document.getElementById('successModal');
    const modalEmail = document.getElementById('modalEmail');
    if (modal && modalEmail) {
        modalEmail.textContent = email;
        modal.classList.add('show');
    }
}

// Real-time validation
const contactInputs = ['name', 'email', 'phone', 'subject', 'message'];
contactInputs.forEach(inputId => {
    const input = document.getElementById(inputId);
    if (input) {
        input.addEventListener('blur', function() {
            const formGroup = this.closest('.form-group');
            formGroup.classList.remove('error');
        });
    }
});
