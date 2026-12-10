document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-demo-email]').forEach((button) => {
        button.addEventListener('click', () => {
            document.getElementById('email').value = button.getAttribute('data-demo-email');
            document.getElementById('password').value = 'password123';
        });
    });
});