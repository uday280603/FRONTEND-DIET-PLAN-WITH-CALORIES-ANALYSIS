// Diet Plans JavaScript (for bulking, cutting, maintenance)
document.addEventListener('DOMContentLoaded', function() {
    console.log('Diet plan page loaded successfully');
    
    // Check if user is logged in
    if (!localStorage.getItem('userLoggedIn')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data
    const userName = localStorage.getItem('userName') || 'User';
    document.getElementById('userNameDisplay').textContent = userName;
    
    // Get current page type (bulking, cutting, maintenance)
    const currentPage = window.location.pathname.split('/').pop().split('.')[0];
    const goal = currentPage.replace('-diet', '');
    
    // Load plan data
    const dietCalories = localStorage.getItem('dietCalories') || '2000';
    const mealsPerDay = localStorage.getItem('mealsPerDay') || '4';
    const dietType = localStorage.getItem('dietType') || 'balanced';
    
    // Update plan summary
    document.getElementById('totalCalories').textContent = dietCalories;
    document.getElementById('mealsPerDay').textContent = mealsPerDay;
    document.getElementById('calorieTarget').textContent = dietCalories;
    
    // Calculate macronutrients based on goal
    let proteinPercent, carbsPercent, fatsPercent;
    let proteinGrams, carbsGrams, fatsGrams;
    
    switch(goal) {
        case 'bulking':
            proteinPercent = 0.30;
            carbsPercent = 0.50;
            fatsPercent = 0.20;
            break;
        case 'cutting':
            proteinPercent = 0.40;
            carbsPercent = 0.30;
            fatsPercent = 0.30;
            break;
        case 'maintenance':
        default:
            proteinPercent = 0.30;
            carbsPercent = 0.40;
            fatsPercent = 0.30;
    }
    
    // Calculate grams
    proteinGrams = Math.round((dietCalories * proteinPercent) / 4);
    carbsGrams = Math.round((dietCalories * carbsPercent) / 4);
    fatsGrams = Math.round((dietCalories * fatsPercent) / 9);
    
    // Update nutrition breakdown
    document.getElementById('proteinTarget').textContent = proteinGrams;
    document.getElementById('proteinDisplay').textContent = proteinGrams + 'g';
    document.getElementById('carbsDisplay').textContent = carbsGrams + 'g';
    document.getElementById('fatsDisplay').textContent = fatsGrams + 'g';
    
    // Animate nutrition bars
    setTimeout(() => {
        document.getElementById('proteinBar').style.width = (proteinPercent * 100) + '%';
        document.getElementById('carbsBar').style.width = (carbsPercent * 100) + '%';
        document.getElementById('fatsBar').style.width = (fatsPercent * 100) + '%';
    }, 500);
    
    // Day selector functionality
    const dayButtons = document.querySelectorAll('.day-btn');
    const dayContents = document.querySelectorAll('.day-content');
    
    dayButtons.forEach(button => {
        button.addEventListener('click', function() {
            const day = this.getAttribute('data-day');
            
            // Update active button
            dayButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            dayContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === 'day' + day) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Download PDF button
    const downloadPlanBtn = document.getElementById('downloadPlanBtn');
    if (downloadPlanBtn) {
        downloadPlanBtn.addEventListener('click', function() {
            // In a real application, this would generate and download a PDF
            // For this demo, we'll show a message and simulate download
            
            const planData = {
                goal: goal.charAt(0).toUpperCase() + goal.slice(1) + ' Diet',
                calories: dietCalories,
                protein: proteinGrams + 'g',
                carbs: carbsGrams + 'g',
                fats: fatsGrams + 'g',
                date: new Date().toLocaleDateString(),
                userName: userName
            };
            
            // Show download message
            alert('PDF download started! In a real application, this would generate a beautiful PDF with your diet plan.\n\n' +
                  `Plan: ${planData.goal}\n` +
                  `Calories: ${planData.calories}\n` +
                  `Protein: ${planData.protein}\n` +
                  `Carbs: ${planData.carbs}\n` +
                  `Fats: ${planData.fats}\n` +
                  `Generated for: ${planData.userName}\n` +
                  `Date: ${planData.date}`);
            
            // Simulate download
            console.log('PDF would be generated with:', planData);
            
            // Update goals achieved
            let goalsAchieved = parseInt(localStorage.getItem('goalsAchieved') || '0');
            goalsAchieved++;
            localStorage.setItem('goalsAchieved', goalsAchieved);
        });
    }
    
    // Print plan button
    const printPlanBtn = document.getElementById('printPlanBtn');
    if (printPlanBtn) {
        printPlanBtn.addEventListener('click', function() {
            window.print();
        });
    }
    
    // Print grocery list button
    const printGroceryBtn = document.getElementById('printGroceryBtn');
    if (printGroceryBtn) {
        printGroceryBtn.addEventListener('click', function() {
            // Select all checkboxes
            const checkboxes = document.querySelectorAll('.grocery-category input[type="checkbox"]');
            checkboxes.forEach(cb => cb.checked = true);
            
            // Print only the grocery list section
            const printContent = document.querySelector('.grocery-list').innerHTML;
            const originalContent = document.body.innerHTML;
            
            document.body.innerHTML = `
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Grocery List - ${goal.charAt(0).toUpperCase() + goal.slice(1)} Diet</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; }
                        h1 { color: #2E7D32; }
                        h2 { color: #333; margin-top: 20px; }
                        ul { list-style: none; padding: 0; }
                        li { padding: 5px 0; border-bottom: 1px solid #eee; }
                        .checked { text-decoration: line-through; color: #999; }
                        .print-header { text-align: center; margin-bottom: 30px; }
                    </style>
                </head>
                <body>
                    <div class="print-header">
                        <h1>DietPlan Pro - Grocery List</h1>
                        <p><strong>Plan:</strong> ${goal.charAt(0).toUpperCase() + goal.slice(1)} Diet</p>
                        <p><strong>For:</strong> ${userName}</p>
                        <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
                    </div>
                    ${printContent}
                    <script>
                        // Add checkbox functionality for printed version
                        document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
                            cb.addEventListener('change', function() {
                                const li = this.parentElement;
                                if(this.checked) {
                                    li.classList.add('checked');
                                } else {
                                    li.classList.remove('checked');
                                }
                            });
                        });
                    <\/script>
                </body>
                </html>
            `;
            
            window.print();
            document.body.innerHTML = originalContent;
            location.reload();
        });
    }
    
    // Grocery list checkbox functionality
    const groceryCheckboxes = document.querySelectorAll('.grocery-category input[type="checkbox"]');
    groceryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const li = this.parentElement;
            if(this.checked) {
                li.style.textDecoration = 'line-through';
                li.style.color = '#999';
            } else {
                li.style.textDecoration = 'none';
                li.style.color = 'var(--text-dark)';
            }
            
            // Save checked state
            const groceryList = localStorage.getItem('groceryList') || '{}';
            const groceryData = JSON.parse(groceryList);
            const itemText = li.textContent.trim();
            groceryData[itemText] = this.checked;
            localStorage.setItem('groceryList', JSON.stringify(groceryData));
        });
        
        // Load saved state
        const groceryList = localStorage.getItem('groceryList');
        if (groceryList) {
            const groceryData = JSON.parse(groceryList);
            const itemText = checkbox.parentElement.textContent.trim();
            if (groceryData[itemText]) {
                checkbox.checked = true;
                checkbox.parentElement.style.textDecoration = 'line-through';
                checkbox.parentElement.style.color = '#999';
            }
        }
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
    
    // Update meal plan based on diet type
    function updateMealPlanForDietType() {
        const dietType = localStorage.getItem('dietType') || 'balanced';
        
        // This function would update meal items based on diet type
        // For this demo, we'll just log it
        console.log('Diet type selected:', dietType);
        
        // In a real application, you would fetch different meal plans
        // based on diet type (vegetarian, vegan, keto, paleo, etc.)
    }
    
    // Call function to update meal plan
    updateMealPlanForDietType();
});