// Form validation and interactivity
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const accountIdInput = document.getElementById('accountId');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const rememberMe = document.getElementById('rememberMe');
    const loginBtn = document.getElementById('loginBtn');

    // Load saved credentials if remember me was checked
    if (localStorage.getItem('rememberMe') === 'true') {
        const savedAccountId = localStorage.getItem('accountId');
        if (savedAccountId) {
            accountIdInput.value = savedAccountId;
            rememberMe.checked = true;
        }
    }

    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        togglePasswordBtn.classList.toggle('active');
    });

    // Form validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email) || /^\d{10,}$/.test(email); // Email or account ID (digits)
    }

    function validatePassword(password) {
        return password.length >= 6; // Minimum 6 characters
    }

    function clearError(inputId) {
        const errorElement = document.getElementById(inputId + 'Error');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
    }

    function showError(inputId, message) {
        const errorElement = document.getElementById(inputId + 'Error');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
    }

    // Real-time validation
    accountIdInput.addEventListener('blur', function() {
        if (this.value && !validateEmail(this.value)) {
            showError('accountId', 'Please enter a valid email or account ID');
        } else {
            clearError('accountId');
        }
    });

    passwordInput.addEventListener('blur', function() {
        if (this.value && !validatePassword(this.value)) {
            showError('password', 'Password must be at least 6 characters');
        } else {
            clearError('password');
        }
    });

    accountIdInput.addEventListener('focus', function() {
        clearError('accountId');
    });

    passwordInput.addEventListener('focus', function() {
        clearError('password');
    });

    // Form submission
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const accountId = accountIdInput.value.trim();
        const password = passwordInput.value;

        // Validate inputs
        let hasErrors = false;

        if (!accountId) {
            showError('accountId', 'Account ID or Email is required');
            hasErrors = true;
        } else if (!validateEmail(accountId)) {
            showError('accountId', 'Please enter a valid email or account ID');
            hasErrors = true;
        } else {
            clearError('accountId');
        }

        if (!password) {
            showError('password', 'Password is required');
            hasErrors = true;
        } else if (!validatePassword(password)) {
            showError('password', 'Password must be at least 6 characters');
            hasErrors = true;
        } else {
            clearError('password');
        }

        if (hasErrors) {
            return;
        }

        // Show loading state
        loginBtn.disabled = true;
        loginBtn.classList.add('loading');

        try {
            // Simulate API call (in real app, this would be an actual request)
            await simulateLogin(accountId, password);

            // Save credentials if remember me is checked
            if (rememberMe.checked) {
                localStorage.setItem('rememberMe', 'true');
                localStorage.setItem('accountId', accountId);
            } else {
                localStorage.removeItem('rememberMe');
                localStorage.removeItem('accountId');
            }

            // Show success modal
            showSuccessModal();

            // Reset form
            loginForm.reset();
        } catch (error) {
            // Show error modal
            showErrorModal(error.message);
        } finally {
            // Reset button state
            loginBtn.disabled = false;
            loginBtn.classList.remove('loading');
        }
    });

    /**
     * Simulates a login API call
     * @param {string} accountId - The account ID or email
     * @param {string} password - The password
     * @returns {Promise<void>}
     */
    function simulateLogin(accountId, password) {
        return new Promise((resolve, reject) => {
            // Simulate network delay
            setTimeout(() => {
                // Demo credentials for testing
                const validCredentials = [
                    { accountId: 'demo@securebank.com', password: 'demo123' },
                    { accountId: '1234567890', password: 'demo123' }
                ];

                const isValid = validCredentials.some(cred =>
                    cred.accountId === accountId && cred.password === password
                );

                if (isValid) {
                    resolve();
                } else {
                    reject(new Error('Invalid Account ID or Email and Password combination'));
                }
            }, 1500);
        });
    }

    /**
     * Display success modal
     */
    function showSuccessModal() {
        const modal = document.getElementById('successModal');
        modal.classList.remove('hidden');

        // Auto-close after 3 seconds
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 3000);
    }

    /**
     * Display error modal
     * @param {string} message - Error message to display
     */
    function showErrorModal(message) {
        const modal = document.getElementById('errorModal');
        const errorMessage = document.getElementById('errorMessage');
        errorMessage.textContent = message || 'Login failed. Please try again.';
        modal.classList.remove('hidden');
    }
});

/**
 * Close error modal
 */
function closeErrorModal() {
    const modal = document.getElementById('errorModal');
    modal.classList.add('hidden');
}

// Demo: Close error modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const errorModal = document.getElementById('errorModal');
        if (!errorModal.classList.contains('hidden')) {
            closeErrorModal();
        }
    }
});
