function validateForm(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const usernameError = document.getElementById('usernameError');
    const passwordError = document.getElementById('passwordError');
    const formSuccess = document.getElementById('formSuccess');
    let isValid = true;

    // Reset messages
    usernameError.style.display = 'none';
    passwordError.style.display = 'none';
    formSuccess.style.display = 'none';

    // Validate username
    if (username.length < 3) {
        usernameError.style.display = 'block';
        isValid = false;
    }

    // Validate password
    if (password.length < 6) {
        passwordError.style.display = 'block';
        isValid = false;
    }

    // Show success message if valid
    if (isValid) {
        formSuccess.style.display = 'block';
        document.getElementById('loginForm').reset();
    }

    return isValid;
}