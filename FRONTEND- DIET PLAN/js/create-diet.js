// Create Diet JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Create diet page loaded successfully');
    
    // Check if user is logged in
    if (!localStorage.getItem('userLoggedIn')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data
    const userName = localStorage.getItem('userName') || 'User';
    document.getElementById('userNameDisplay').textContent = userName;
    
    // Load daily calories
    const dailyCalories = localStorage.getItem('dailyCalories') || '0';
    const caloriesDisplay = document.getElementById('dailyCaloriesDisplay');
    const caloriesSource = document.getElementById('caloriesSource');
    
    if (dailyCalories !== '0') {
        caloriesDisplay.textContent = dailyCalories;
        caloriesSource.textContent = 'Based on your calorie calculation';
    } else {
        caloriesDisplay.textContent = '2000';
        caloriesSource.textContent = 'Default value - Please calculate calories first';
    }
    
    // Diet selection
    const dietOptions = document.querySelectorAll('.select-diet');
    const customCaloriesSection = document.getElementById('customCaloriesSection');
    const customCaloriesInput = document.getElementById('customCalories');
    const calorieSlider = document.getElementById('calorieSlider');
    const generateDietBtn = document.getElementById('generateDietBtn');
    const recalculateBtn = document.getElementById('recalculateBtn');
    
    let selectedGoal = '';
    
    // Diet option selection
    dietOptions.forEach(option => {
        option.addEventListener('click', function() {
            selectedGoal = this.getAttribute('data-goal');
            
            // Update UI
            dietOptions.forEach(opt => {
                opt.closest('.diet-option-card').classList.remove('selected');
            });
            this.closest('.diet-option-card').classList.add('selected');
            
            // Show custom calories section
            customCaloriesSection.style.display = 'block';
            
            // Set default calories based on goal
            let baseCalories = parseInt(dailyCalories) || 2000;
            let goalCalories = baseCalories;
            
            switch(selectedGoal) {
                case 'bulking':
                    goalCalories = baseCalories + 300;
                    break;
                case 'cutting':
                    goalCalories = baseCalories - 500;
                    break;
                case 'maintenance':
                    goalCalories = baseCalories;
                    break;
            }
            
            // Update inputs
            customCaloriesInput.value = goalCalories;
            calorieSlider.value = goalCalories;
            
            // Scroll to custom section
            customCaloriesSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });
    
    // Sync slider and input
    customCaloriesInput.addEventListener('input', function() {
        const value = parseInt(this.value) || 2000;
        calorieSlider.value = value;
        updateCaloriesDisplay(value);
    });
    
    calorieSlider.addEventListener('input', function() {
        const value = parseInt(this.value);
        customCaloriesInput.value = value;
        updateCaloriesDisplay(value);
    });
    
    // Update calories display function
    function updateCaloriesDisplay(calories) {
        caloriesDisplay.textContent = calories;
        caloriesSource.textContent = 'Custom value for ' + selectedGoal;
    }
    
    // Generate diet plan
    generateDietBtn.addEventListener('click', function() {
        const calories = parseInt(customCaloriesInput.value) || 2000;
        const dietType = document.getElementById('dietType').value;
        const mealsPerDay = parseInt(document.getElementById('mealsPerDay').value);
        
        if (!selectedGoal) {
            alert('Please select a diet goal first');
            return;
        }
        
        if (calories < 1000 || calories > 5000) {
            alert('Please enter calories between 1000 and 5000');
            return;
        }
        
        // Save selected preferences
        localStorage.setItem('selectedGoal', selectedGoal);
        localStorage.setItem('dietCalories', calories);
        localStorage.setItem('dietType', dietType);
        localStorage.setItem('mealsPerDay', mealsPerDay);
        
        // Get active food preferences
        const activePreferences = [];
        document.querySelectorAll('.food-tag.active').forEach(tag => {
            activePreferences.push(tag.getAttribute('data-preference'));
        });
        localStorage.setItem('foodPreferences', JSON.stringify(activePreferences));
        
        // Redirect to appropriate diet plan page
        switch(selectedGoal) {
            case 'bulking':
                window.location.href = 'bulking-diet.html';
                break;
            case 'cutting':
                window.location.href = 'cutting-diet.html';
                break;
            case 'maintenance':
                window.location.href = 'maintenance-diet.html';
                break;
        }
    });
    
    // Recalculate calories
    recalculateBtn.addEventListener('click', function() {
        window.location.href = 'calculate-calories.html';
    });
    
    // Food tag selection
    document.querySelectorAll('.food-tag').forEach(tag => {
        tag.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
    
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
            localStorage.removeItem('activityLevel');
            
            // Redirect to landing page
            window.location.href = 'index.html';
        });
    }
    
    // Auto-select based on saved data
    const savedGoal = localStorage.getItem('selectedGoal');
    if (savedGoal) {
        const targetOption = document.querySelector(`.select-diet[data-goal="${savedGoal}"]`);
        if (targetOption) {
            setTimeout(() => {
                targetOption.click();
            }, 500);
        }
    }
});