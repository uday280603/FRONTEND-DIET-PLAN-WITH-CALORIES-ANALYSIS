// Calculate Calories JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Calculate calories page loaded successfully');
    
    // Check if user is logged in
    if (!localStorage.getItem('userLoggedIn')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data into form
    const userData = {
        age: localStorage.getItem('userAge') || '25',
        weight: localStorage.getItem('userWeight') || '70',
        height: localStorage.getItem('userHeight') || '175',
        gender: localStorage.getItem('userGender') || 'male',
        activityLevel: localStorage.getItem('activityLevel') || 'moderate'
    };
    
    // Set form values
    document.getElementById('age').value = userData.age;
    document.getElementById('weight').value = userData.weight;
    document.getElementById('height').value = userData.height;
    document.getElementById('gender').value = userData.gender;
    document.getElementById('activityLevel').value = userData.activityLevel;
    
    // Update user name display
    const userName = localStorage.getItem('userName') || 'User';
    document.getElementById('userNameDisplay').textContent = userName;
    
    // Calculate button
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const saveResultsBtn = document.getElementById('saveResultsBtn');
    const createDietBtn = document.getElementById('createDietBtn');
    const resultsSection = document.getElementById('resultsSection');
    const resultsContent = document.getElementById('resultsContent');
    
    // Activity level multipliers
    const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        veryActive: 1.9
    };
    
    // Goal adjustments
    const goalAdjustments = {
        weightLoss: -500,
        maintenance: 0,
        muscleGain: 300
    };
    
    // Calculate BMR (Mifflin-St Jeor Equation)
    function calculateBMR(weight, height, age, gender) {
        if (gender === 'male') {
            return 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            return 10 * weight + 6.25 * height - 5 * age - 161;
        }
    }
    
    // Calculate TDEE
    function calculateTDEE(bmr, activityLevel) {
        return bmr * activityMultipliers[activityLevel];
    }
    
    // Calculate BMI
    function calculateBMI(weight, height) {
        const heightInMeters = height / 100;
        return (weight / (heightInMeters * heightInMeters)).toFixed(1);
    }
    
    // Get BMI category
    function getBMICategory(bmi) {
        if (bmi < 18.5) return 'Underweight';
        if (bmi < 25) return 'Normal weight';
        if (bmi < 30) return 'Overweight';
        return 'Obese';
    }
    
    // Calculate macronutrients
    function calculateMacros(calories, goal) {
        let proteinPercent, carbsPercent, fatsPercent;
        
        switch(goal) {
            case 'weightLoss':
                proteinPercent = 0.40;
                carbsPercent = 0.30;
                fatsPercent = 0.30;
                break;
            case 'muscleGain':
                proteinPercent = 0.30;
                carbsPercent = 0.50;
                fatsPercent = 0.20;
                break;
            default: // maintenance
                proteinPercent = 0.30;
                carbsPercent = 0.40;
                fatsPercent = 0.30;
        }
        
        // Calculate grams (4 calories per gram for protein/carbs, 9 for fats)
        const proteinGrams = Math.round((calories * proteinPercent) / 4);
        const carbsGrams = Math.round((calories * carbsPercent) / 4);
        const fatsGrams = Math.round((calories * fatsPercent) / 9);
        
        return {
            protein: proteinGrams,
            carbs: carbsGrams,
            fats: fatsGrams,
            proteinPercent: Math.round(proteinPercent * 100),
            carbsPercent: Math.round(carbsPercent * 100),
            fatsPercent: Math.round(fatsPercent * 100)
        };
    }
    
    // Format number with commas
    function formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    
    // Calculate calories
    calculateBtn.addEventListener('click', function() {
        // Get form values
        const age = parseInt(document.getElementById('age').value);
        const weight = parseFloat(document.getElementById('weight').value);
        const height = parseFloat(document.getElementById('height').value);
        const gender = document.getElementById('gender').value;
        const activityLevel = document.getElementById('activityLevel').value;
        const goal = document.getElementById('goal').value;
        
        // Validate inputs
        if (!age || !weight || !height) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Calculate values
        const bmr = calculateBMR(weight, height, age, gender);
        const tdee = calculateTDEE(bmr, activityLevel);
        const goalCalories = Math.round(tdee + goalAdjustments[goal]);
        const bmi = calculateBMI(weight, height);
        const bmiCategory = getBMICategory(bmi);
        const macros = calculateMacros(goalCalories, goal);
        
        // Update UI
        document.getElementById('bmrValue').textContent = formatNumber(Math.round(bmr));
        document.getElementById('tdeeValue').textContent = formatNumber(Math.round(tdee));
        document.getElementById('goalCaloriesValue').textContent = formatNumber(goalCalories);
        document.getElementById('bmiValue').textContent = bmi;
        document.getElementById('bmiCategory').textContent = bmiCategory;
        
        // Update macronutrients
        document.getElementById('proteinValue').textContent = macros.protein + 'g';
        document.getElementById('carbsValue').textContent = macros.carbs + 'g';
        document.getElementById('fatsValue').textContent = macros.fats + 'g';
        
        document.getElementById('proteinPercentage').textContent = macros.proteinPercent + '%';
        document.getElementById('carbsPercentage').textContent = macros.carbsPercent + '%';
        document.getElementById('fatsPercentage').textContent = macros.fatsPercent + '%';
        
        // Animate macro bars
        setTimeout(() => {
            document.getElementById('proteinBar').style.width = macros.proteinPercent + '%';
            document.getElementById('carbsBar').style.width = macros.carbsPercent + '%';
            document.getElementById('fatsBar').style.width = macros.fatsPercent + '%';
        }, 100);
        
        // Show results
        resultsContent.style.display = 'flex';
        resultsSection.querySelector('.results-placeholder').style.display = 'none';
        
        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Save calculated data for later use
        localStorage.setItem('calculatedBMR', Math.round(bmr));
        localStorage.setItem('calculatedTDEE', Math.round(tdee));
        localStorage.setItem('calculatedCalories', goalCalories);
        localStorage.setItem('calculatedBMI', bmi);
    });
    
    // Reset button
    resetBtn.addEventListener('click', function() {
        document.getElementById('age').value = userData.age;
        document.getElementById('weight').value = userData.weight;
        document.getElementById('height').value = userData.height;
        document.getElementById('gender').value = userData.gender;
        document.getElementById('activityLevel').value = userData.activityLevel;
        document.getElementById('goal').value = 'muscleGain';
        
        // Hide results
        resultsContent.style.display = 'none';
        resultsSection.querySelector('.results-placeholder').style.display = 'block';
    });
    
    // Save results button
    saveResultsBtn.addEventListener('click', function() {
        const calories = document.getElementById('goalCaloriesValue').textContent;
        if (calories === '0') {
            alert('Please calculate calories first');
            return;
        }
        
        // Save to localStorage
        localStorage.setItem('dailyCalories', calories.replace(/,/g, ''));
        localStorage.setItem('userWeight', document.getElementById('weight').value);
        localStorage.setItem('userHeight', document.getElementById('height').value);
        localStorage.setItem('userAge', document.getElementById('age').value);
        localStorage.setItem('userGender', document.getElementById('gender').value);
        localStorage.setItem('activityLevel', document.getElementById('activityLevel').value);
        
        // Show success message
        alert('Results saved successfully! Your daily calories have been updated in your dashboard.');
        
        // Update goals achieved
        let goalsAchieved = parseInt(localStorage.getItem('goalsAchieved') || '0');
        goalsAchieved++;
        localStorage.setItem('goalsAchieved', goalsAchieved);
    });
    
    // Create diet plan button
    createDietBtn.addEventListener('click', function() {
        const calories = document.getElementById('goalCaloriesValue').textContent;
        if (calories === '0') {
            alert('Please calculate calories first');
            return;
        }
        
        // Save calories and redirect
        localStorage.setItem('dailyCalories', calories.replace(/,/g, ''));
        window.location.href = 'create-diet.html';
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
    
    // Auto-calculate if data exists
    const savedCalories = localStorage.getItem('dailyCalories');
    if (savedCalories && savedCalories !== '0') {
        // Simulate click on calculate button
        setTimeout(() => {
            calculateBtn.click();
        }, 500);
    }
});