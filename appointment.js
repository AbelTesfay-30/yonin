// ===================================
// Appointment Form Handler
// ===================================

const appointmentForm = document.getElementById('appointmentForm');

if (appointmentForm) {
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Validate form
        if (validateAppointmentForm()) {
            // Get form data
            const formData = {
                fullName: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                service: document.getElementById('service').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                message: document.getElementById('message').value
            };
            
            // Show loading state
            const submitBtn = appointmentForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
            submitBtn.disabled = true;
            
            // Simulate API call (replace with actual API call)
            setTimeout(() => {
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success modal
                showSuccessModal(formData.phone);
                
                // Reset form
                appointmentForm.reset();
                
                console.log('Appointment booked:', formData);
            }, 1500);
        }
    });
}

function validateAppointmentForm() {
    let isValid = true;
    
    // Full Name validation
    const fullName = document.getElementById('fullName');
    if (fullName.value.trim().length < 3) {
        showError(fullName, 'Please enter your full name (at least 3 characters)');
        isValid = false;
    }
    
    // Phone validation
    const phone = document.getElementById('phone');
    const phonePattern = /^[0-9]{10,11}$/;
    if (!phonePattern.test(phone.value.replace(/[\s-]/g, ''))) {
        showError(phone, 'Please enter a valid phone number (10-11 digits)');
        isValid = false;
    }
    
    // Email validation
    const email = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Service validation
    const service = document.getElementById('service');
    if (!service.value) {
        showError(service, 'Please select a service');
        isValid = false;
    }
    
    // Date validation
    const date = document.getElementById('date');
    if (!date.value) {
        showError(date, 'Please select a date');
        isValid = false;
    } else {
        const selectedDate = new Date(date.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
            showError(date, 'Please select a future date');
            isValid = false;
        }
    }
    
    // Time validation
    const time = document.getElementById('time');
    if (!time.value) {
        showError(time, 'Please select a time');
        isValid = false;
    }
    
    return isValid;
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.textContent = message;
    }
}

function clearErrors() {
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });
}

function showSuccessModal(phone) {
    const modal = document.getElementById('successModal');
    const modalPhone = document.getElementById('modalPhone');
    if (modal && modalPhone) {
        modalPhone.textContent = phone;
        modal.classList.add('show');
    }
}

// Real-time validation
const inputs = ['fullName', 'phone', 'email', 'service', 'date', 'time'];
inputs.forEach(inputId => {
    const input = document.getElementById(inputId);
    if (input) {
        input.addEventListener('blur', function() {
            const formGroup = this.closest('.form-group');
            formGroup.classList.remove('error');
        });
    }
});
