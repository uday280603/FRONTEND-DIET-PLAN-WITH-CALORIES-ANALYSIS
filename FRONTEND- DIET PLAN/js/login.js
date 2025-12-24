// Login Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Login page loaded successfully');
    
    const tabBtns = document.querySelectorAll('.tab-btn');
    const authForms = document.querySelectorAll('.auth-form');
    const switchToLogin = document.querySelector('.switch-to-login');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            authForms.forEach(form => {
                form.classList.remove('active');
                if(form.id === `${tab}Form`) {
                    form.classList.add('active');
                }
            });
        });
    });
    
    if(switchToLogin) {
        switchToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            tabBtns.forEach(btn => {
                btn.classList.remove('active');
                if(btn.getAttribute('data-tab') === 'login') {
                    btn.classList.add('active');
                }
            });
            
            authForms.forEach(form => {
                form.classList.remove('active');
                if(form.id === 'loginForm') {
                    form.classList.add('active');
                }
            });
        });
    }
    
    const toggleLoginPassword = document.getElementById('toggleLoginPassword');
    const toggleSignupPassword = document.getElementById('toggleSignupPassword');
    const loginPassword = document.getElementById('loginPassword');
    const signupPassword = document.getElementById('signupPassword');
    
    function togglePasswordVisibility(button, input) {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if(input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    }
    
    if(toggleLoginPassword && loginPassword) {
        togglePasswordVisibility(toggleLoginPassword, loginPassword);
    }
    
    if(toggleSignupPassword && signupPassword) {
        togglePasswordVisibility(toggleSignupPassword, signupPassword);
    }
    
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if(loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            if(!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            console.log('Login attempt with:', { email, password });
            
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userName', email.split('@')[0]);
            localStorage.setItem('userEmail', email);
            window.location.href = 'dashboard.html';
        });
    }
    
    if(signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const phone = document.getElementById('signupPhone').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const age = document.getElementById('age').value;
            const gender = document.getElementById('gender').value;
            const terms = document.getElementById('terms').checked;
            
            if(!name || !email || !phone || !password || !confirmPassword || !age || !gender) {
                alert('Please fill in all required fields');
                return;
            }
            
            if(!terms) {
                alert('Please accept the terms and conditions');
                return;
            }
            
            if(password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            if(password.length < 6) {
                alert('Password must be at least 6 characters long');
                return;
            }
            
            console.log('Signup attempt with:', { 
                name, email, phone, age, gender 
            });
            
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userName', name);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userPhone', phone);
            localStorage.setItem('userAge', age);
            localStorage.setItem('userGender', gender);
            window.location.href = 'dashboard.html';
        });
    }
    
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'Google' : 'Facebook';
            alert(`In a real application, this would redirect to ${provider} authentication`);
        });
    });
});