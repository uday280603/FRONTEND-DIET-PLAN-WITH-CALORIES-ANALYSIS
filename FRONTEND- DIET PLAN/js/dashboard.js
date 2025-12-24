// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard page loaded successfully');
    
    // Check if user is logged in
    if (!localStorage.getItem('userLoggedIn')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data
    const userName = localStorage.getItem('userName') || 'User';
    const userEmail = localStorage.getItem('userEmail') || 'user@example.com';
    const userAge = localStorage.getItem('userAge') || '25';
    const userGender = localStorage.getItem('userGender') || 'male';
    const userWeight = localStorage.getItem('userWeight') || '70';
    const userHeight = localStorage.getItem('userHeight') || '175';
    const dailyCalories = localStorage.getItem('dailyCalories') || '0';
    
    // Update user info display
    document.getElementById('userNameDisplay').textContent = userName;
    document.getElementById('userEmailDisplay').textContent = userEmail;
    document.getElementById('welcomeUserName').textContent = userName;
    
    // Update stats
    document.getElementById('dailyCalories').textContent = dailyCalories;
    document.getElementById('currentWeight').textContent = userWeight + ' kg';
    
    // Calculate and display BMI
    if (userWeight && userHeight) {
        const bmi = calculateBMI(userWeight, userHeight);
        document.getElementById('bmiValue').textContent = bmi;
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Clear user data
            localStorage.removeItem('userLoggedIn');
            localStorage.removeItem('userName');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userAge');
            localStorage.removeItem('userGender');
            localStorage.removeItem('userWeight');
            localStorage.removeItem('userHeight');
            localStorage.removeItem('dailyCalories');
            
            // Redirect to landing page
            window.location.href = 'index.html';
        });
    }
    
    // View Progress Button
    const viewProgressBtn = document.getElementById('viewProgressBtn');
    if (viewProgressBtn) {
        viewProgressBtn.addEventListener('click', function() {
            alert('Progress tracking feature will be available soon!');
        });
    }
    
    // User profile dropdown
    const userProfile = document.querySelector('.user-profile');
    if (userProfile) {
        userProfile.addEventListener('click', function() {
            const dropdown = document.createElement('div');
            dropdown.className = 'user-dropdown';
            dropdown.innerHTML = `
                <div class="dropdown-item" id="editProfileBtn">
                    <i class="fas fa-user-edit"></i>
                    Edit Profile
                </div>
                <div class="dropdown-item" id="settingsBtn">
                    <i class="fas fa-cog"></i>
                    Settings
                </div>
                <div class="dropdown-item" id="helpBtn">
                    <i class="fas fa-question-circle"></i>
                    Help & Support
                </div>
                <div class="dropdown-divider"></div>
                <div class="dropdown-item" id="dropdownLogoutBtn">
                    <i class="fas fa-sign-out-alt"></i>
                    Logout
                </div>
            `;
            
            // Style the dropdown
            dropdown.style.cssText = `
                position: absolute;
                top: 100%;
                right: 0;
                background: white;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.15);
                min-width: 200px;
                z-index: 1000;
                margin-top: 10px;
                padding: 10px 0;
                display: none;
            `;
            
            this.appendChild(dropdown);
            dropdown.style.display = 'block';
            
            // Add dropdown item styles
            const style = document.createElement('style');
            style.textContent = `
                .dropdown-item {
                    padding: 12px 20px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    cursor: pointer;
                    transition: background 0.2s;
                    color: var(--text-dark);
                    text-decoration: none;
                }
                .dropdown-item:hover {
                    background-color: var(--background);
                }
                .dropdown-divider {
                    height: 1px;
                    background-color: var(--gray-light);
                    margin: 5px 0;
                }
            `;
            document.head.appendChild(style);
            
            // Close dropdown when clicking outside
            document.addEventListener('click', function closeDropdown(e) {
                if (!userProfile.contains(e.target)) {
                    dropdown.remove();
                    document.removeEventListener('click', closeDropdown);
                }
            });
            
            // Dropdown button handlers
            document.getElementById('editProfileBtn').addEventListener('click', function() {
                alert('Edit profile feature coming soon!');
                dropdown.remove();
            });
            
            document.getElementById('settingsBtn').addEventListener('click', function() {
                alert('Settings feature coming soon!');
                dropdown.remove();
            });
            
            document.getElementById('helpBtn').addEventListener('click', function() {
                alert('Help & support feature coming soon!');
                dropdown.remove();
            });
            
            document.getElementById('dropdownLogoutBtn').addEventListener('click', function() {
                logoutBtn.click();
            });
        });
    }
    
    // Calculate BMI function
    function calculateBMI(weight, height) {
        const heightInMeters = height / 100;
        const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
        return bmi;
    }
    
    // Update goals achieved based on activity
    const goalsAchieved = localStorage.getItem('goalsAchieved') || '0';
    document.getElementById('goalsAchieved').textContent = goalsAchieved;
    
    // Simulate loading animation for stats
    const statValues = document.querySelectorAll('.stat-content h3');
    statValues.forEach(stat => {
        if (stat.textContent === '0' || stat.textContent === '--' || stat.textContent === '-- kg') {
            const originalValue = stat.textContent;
            stat.textContent = '...';
            
            setTimeout(() => {
                stat.textContent = originalValue;
            }, 1000);
        }
    });
});