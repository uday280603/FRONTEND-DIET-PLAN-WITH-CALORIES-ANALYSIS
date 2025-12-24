// Custom Recommendations JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Custom recommendations page loaded successfully');
    
    // Check if user is logged in
    if (!localStorage.getItem('userLoggedIn')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data
    const userName = localStorage.getItem('userName') || 'User';
    document.getElementById('userNameDisplay').textContent = userName;
    
    // Food database
    const foodDatabase = {
        protein: [
            {
                id: 1,
                name: "Chicken Breast",
                calories: 165,
                protein: 31,
                carbs: 0,
                fats: 3.6,
                description: "Lean protein source, great for muscle building",
                mealType: ["lunch", "dinner"],
                restrictions: ["glutenFree", "dairyFree"]
            },
            {
                id: 2,
                name: "Salmon",
                calories: 206,
                protein: 22,
                carbs: 0,
                fats: 13,
                description: "Rich in Omega-3 fatty acids and high-quality protein",
                mealType: ["lunch", "dinner"],
                restrictions: ["glutenFree", "dairyFree"]
            },
            {
                id: 3,
                name: "Greek Yogurt",
                calories: 59,
                protein: 10,
                carbs: 3.6,
                fats: 0.4,
                description: "High protein dairy option, great for snacks",
                mealType: ["breakfast", "snack"],
                restrictions: ["glutenFree"]
            },
            {
                id: 4,
                name: "Eggs",
                calories: 155,
                protein: 13,
                carbs: 1.1,
                fats: 11,
                description: "Complete protein with essential amino acids",
                mealType: ["breakfast", "lunch", "dinner"],
                restrictions: ["glutenFree", "lowCarb"]
            },
            {
                id: 5,
                name: "Whey Protein",
                calories: 120,
                protein: 24,
                carbs: 3,
                fats: 1,
                description: "Fast-absorbing protein perfect for post-workout",
                mealType: ["breakfast", "snack"],
                restrictions: ["glutenFree", "lowCarb"]
            },
            {
                id: 6,
                name: "Tofu",
                calories: 76,
                protein: 8,
                carbs: 1.9,
                fats: 4.8,
                description: "Plant-based protein, versatile for cooking",
                mealType: ["lunch", "dinner"],
                restrictions: ["vegetarian", "vegan", "glutenFree", "dairyFree"]
            }
        ],
        carbs: [
            {
                id: 7,
                name: "Brown Rice",
                calories: 111,
                protein: 2.6,
                carbs: 23,
                fats: 0.9,
                description: "Complex carbohydrates, rich in fiber",
                mealType: ["lunch", "dinner"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan"]
            },
            {
                id: 8,
                name: "Sweet Potato",
                calories: 86,
                protein: 1.6,
                carbs: 20,
                fats: 0.1,
                description: "Rich in vitamins and complex carbs",
                mealType: ["breakfast", "lunch", "dinner"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan"]
            },
            {
                id: 9,
                name: "Oats",
                calories: 389,
                protein: 16.9,
                carbs: 66,
                fats: 6.9,
                description: "High fiber, keeps you full longer",
                mealType: ["breakfast"],
                restrictions: ["vegetarian", "vegan"]
            },
            {
                id: 10,
                name: "Quinoa",
                calories: 120,
                protein: 4.4,
                carbs: 21,
                fats: 1.9,
                description: "Complete protein and complex carb source",
                mealType: ["lunch", "dinner"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan"]
            },
            {
                id: 11,
                name: "Whole Wheat Bread",
                calories: 247,
                protein: 13,
                carbs: 41,
                fats: 3.4,
                description: "Fiber-rich carbohydrate source",
                mealType: ["breakfast", "lunch"],
                restrictions: ["vegetarian"]
            }
        ],
        veggies: [
            {
                id: 12,
                name: "Broccoli",
                calories: 34,
                protein: 2.8,
                carbs: 7,
                fats: 0.4,
                description: "High in fiber and vitamin C",
                mealType: ["lunch", "dinner"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan", "lowCarb"]
            },
            {
                id: 13,
                name: "Spinach",
                calories: 23,
                protein: 2.9,
                carbs: 3.6,
                fats: 0.4,
                description: "Rich in iron and antioxidants",
                mealType: ["breakfast", "lunch", "dinner"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan", "lowCarb"]
            },
            {
                id: 14,
                name: "Avocado",
                calories: 160,
                protein: 2,
                carbs: 9,
                fats: 15,
                description: "Healthy monounsaturated fats",
                mealType: ["breakfast", "lunch", "dinner", "snack"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan", "lowCarb"]
            },
            {
                id: 15,
                name: "Banana",
                calories: 105,
                protein: 1.3,
                carbs: 27,
                fats: 0.4,
                description: "Quick energy source, rich in potassium",
                mealType: ["breakfast", "snack"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan"]
            },
            {
                id: 16,
                name: "Mixed Berries",
                calories: 57,
                protein: 0.7,
                carbs: 14,
                fats: 0.3,
                description: "Antioxidant-rich, low glycemic index",
                mealType: ["breakfast", "snack"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan", "lowCarb"]
            }
        ],
        fats: [
            {
                id: 17,
                name: "Almonds",
                calories: 579,
                protein: 21,
                carbs: 22,
                fats: 50,
                description: "Healthy fats and vitamin E",
                mealType: ["snack"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan", "lowCarb"]
            },
            {
                id: 18,
                name: "Olive Oil",
                calories: 884,
                protein: 0,
                carbs: 0,
                fats: 100,
                description: "Heart-healthy monounsaturated fats",
                mealType: ["lunch", "dinner"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan", "lowCarb"]
            },
            {
                id: 19,
                name: "Peanut Butter",
                calories: 588,
                protein: 25,
                carbs: 20,
                fats: 50,
                description: "Good source of protein and healthy fats",
                mealType: ["breakfast", "snack"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan"]
            },
            {
                id: 20,
                name: "Chia Seeds",
                calories: 486,
                protein: 16.5,
                carbs: 42,
                fats: 30.7,
                description: "Rich in omega-3 and fiber",
                mealType: ["breakfast", "snack"],
                restrictions: ["glutenFree", "dairyFree", "vegetarian", "vegan", "lowCarb"]
            }
        ]
    };
    
    // Initialize variables
    let currentGoal = 'bulking';
    let currentMealType = 'all';
    let selectedRestrictions = [];
    let minCalories = 100;
    let maxCalories = 800;
    
    // DOM Elements
    const goalButtons = document.querySelectorAll('.filter-btn[data-goal]');
    const mealButtons = document.querySelectorAll('.filter-btn[data-meal]');
    const restrictionCheckboxes = document.querySelectorAll('.filter-checkboxes input[type="checkbox"]');
    const minCaloriesInput = document.getElementById('minCalories');
    const maxCaloriesInput = document.getElementById('maxCalories');
    const calorieRangeSlider = document.getElementById('calorieRange');
    const generateBtn = document.getElementById('generateRecommendations');
    const resetBtn = document.getElementById('resetFilters');
    const resultsCount = document.getElementById('resultsCount');
    const saveFavoritesBtn = document.getElementById('saveFavoritesBtn');
    const createCustomPlanBtn = document.getElementById('createCustomPlanBtn');
    
    // Initialize filters
    function initializeFilters() {
        // Goal buttons
        goalButtons.forEach(button => {
            button.addEventListener('click', function() {
                goalButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                currentGoal = this.getAttribute('data-goal');
                filterAndDisplayFoods();
            });
        });
        
        // Meal type buttons
        mealButtons.forEach(button => {
            button.addEventListener('click', function() {
                mealButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                currentMealType = this.getAttribute('data-meal');
                filterAndDisplayFoods();
            });
        });
        
        // Restriction checkboxes
        restrictionCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                selectedRestrictions = Array.from(restrictionCheckboxes)
                    .filter(cb => cb.checked)
                    .map(cb => cb.id);
                filterAndDisplayFoods();
            });
        });
        
        // Calorie inputs
        minCaloriesInput.addEventListener('input', function() {
            minCalories = parseInt(this.value) || 100;
            if (minCalories > maxCalories) {
                maxCaloriesInput.value = minCalories + 100;
                maxCalories = minCalories + 100;
            }
            calorieRangeSlider.value = maxCalories;
            filterAndDisplayFoods();
        });
        
        maxCaloriesInput.addEventListener('input', function() {
            maxCalories = parseInt(this.value) || 800;
            if (maxCalories < minCalories) {
                minCaloriesInput.value = maxCalories - 100;
                minCalories = maxCalories - 100;
            }
            calorieRangeSlider.value = maxCalories;
            filterAndDisplayFoods();
        });
        
        // Calorie range slider
        calorieRangeSlider.addEventListener('input', function() {
            maxCalories = parseInt(this.value);
            maxCaloriesInput.value = maxCalories;
            filterAndDisplayFoods();
        });
        
        // Generate recommendations button
        generateBtn.addEventListener('click', filterAndDisplayFoods);
        
        // Reset filters button
        resetBtn.addEventListener('click', resetFilters);
        
        // Save favorites button
        if (saveFavoritesBtn) {
            saveFavoritesBtn.addEventListener('click', saveSelectedFoods);
        }
        
        // Create custom plan button
        if (createCustomPlanBtn) {
            createCustomPlanBtn.addEventListener('click', createCustomPlan);
        }
    }
    
    // Filter foods based on current filters
    function filterFoods(foods, category) {
        return foods.filter(food => {
            // Filter by meal type
            if (currentMealType !== 'all' && !food.mealType.includes(currentMealType)) {
                return false;
            }
            
            // Filter by calorie range (per 100g)
            if (food.calories < minCalories || food.calories > maxCalories) {
                return false;
            }
            
            // Filter by restrictions
            if (selectedRestrictions.length > 0) {
                const hasAllRestrictions = selectedRestrictions.every(restriction => 
                    food.restrictions.includes(restriction)
                );
                if (!hasAllRestrictions) {
                    return false;
                }
            }
            
            // Filter by goal
            if (currentGoal === 'bulking' && category === 'carbs') {
                return food.calories > 100; // Higher calorie carbs for bulking
            }
            
            if (currentGoal === 'cutting' && category === 'carbs') {
                return food.calories < 150; // Lower calorie carbs for cutting
            }
            
            return true;
        });
    }
    
    // Create food card HTML
    function createFoodCard(food) {
        return `
            <div class="food-card" data-id="${food.id}" data-category="${food.category}">
                <div class="food-header">
                    <div class="food-name">${food.name}</div>
                    <div class="food-calories">${food.calories} cal/100g</div>
                </div>
                <div class="food-details">
                    <p>${food.description}</p>
                    <div class="food-macros">
                        <div class="macro-item protein">
                            <span class="macro-label">Protein</span>
                            <span class="macro-value">${food.protein}g</span>
                        </div>
                        <div class="macro-item carbs">
                            <span class="macro-label">Carbs</span>
                            <span class="macro-value">${food.carbs}g</span>
                        </div>
                        <div class="macro-item fats">
                            <span class="macro-label">Fats</span>
                            <span class="macro-value">${food.fats}g</span>
                        </div>
                    </div>
                </div>
                <div class="food-actions">
                    <button class="food-btn add" onclick="addToFavorites(${food.id}, '${food.name}')">
                        <i class="fas fa-plus"></i> Add to Favorites
                    </button>
                    <button class="food-btn info" onclick="showFoodInfo(${food.id})">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        `;
    }
    
    // Filter and display foods
    function filterAndDisplayFoods() {
        let totalFoods = 0;
        
        // Process each category
        const categories = ['protein', 'carbs', 'veggies', 'fats'];
        
        categories.forEach(category => {
            const containerId = category === 'veggies' ? 'veggieFoods' : category + 'Foods';
            const container = document.getElementById(containerId);
            
            if (container) {
                // Add category property to foods
                const foodsWithCategory = foodDatabase[category].map(food => ({
                    ...food,
                    category: category
                }));
                
                const filteredFoods = filterFoods(foodsWithCategory, category);
                totalFoods += filteredFoods.length;
                
                // Display foods
                container.innerHTML = filteredFoods.map(createFoodCard).join('');
            }
        });
        
        // Update results count
        resultsCount.textContent = totalFoods;
    }
    
    // Reset all filters
    function resetFilters() {
        // Reset goal
        goalButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-goal') === 'bulking') {
                btn.classList.add('active');
            }
        });
        currentGoal = 'bulking';
        
        // Reset meal type
        mealButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-meal') === 'all') {
                btn.classList.add('active');
            }
        });
        currentMealType = 'all';
        
        // Reset restrictions
        restrictionCheckboxes.forEach(cb => cb.checked = false);
        selectedRestrictions = [];
        
        // Reset calorie range
        minCaloriesInput.value = 100;
        maxCaloriesInput.value = 800;
        calorieRangeSlider.value = 800;
        minCalories = 100;
        maxCalories = 800;
        
        // Refresh display
        filterAndDisplayFoods();
    }
    
    // Add food to favorites
    window.addToFavorites = function(foodId, foodName) {
        let favorites = JSON.parse(localStorage.getItem('foodFavorites') || '[]');
        
        // Check if already in favorites
        if (!favorites.includes(foodId)) {
            favorites.push(foodId);
            localStorage.setItem('foodFavorites', JSON.stringify(favorites));
            
            // Show success message
            alert(`"${foodName}" has been added to your favorites!`);
            
            // Update button
            const button = event.target.closest('.food-btn');
            if (button) {
                button.innerHTML = '<i class="fas fa-check"></i> Added';
                button.classList.add('added');
                button.disabled = true;
            }
        } else {
            alert(`"${foodName}" is already in your favorites!`);
        }
    };
    
    // Show food info
    window.showFoodInfo = function(foodId) {
        // Find food in database
        let food = null;
        for (const category in foodDatabase) {
            food = foodDatabase[category].find(f => f.id === foodId);
            if (food) break;
        }
        
        if (food) {
            const modalHtml = `
                <div class="food-modal">
                    <div class="modal-content">
                        <h3>${food.name}</h3>
                        <div class="modal-details">
                            <p><strong>Description:</strong> ${food.description}</p>
                            <div class="nutrition-facts">
                                <h4>Nutrition Facts (per 100g):</h4>
                                <ul>
                                    <li>Calories: ${food.calories}</li>
                                    <li>Protein: ${food.protein}g</li>
                                    <li>Carbohydrates: ${food.carbs}g</li>
                                    <li>Fats: ${food.fats}g</li>
                                </ul>
                            </div>
                            <div class="meal-types">
                                <h4>Best for:</h4>
                                <p>${food.mealType.map(type => type.charAt(0).toUpperCase() + type.slice(1)).join(', ')}</p>
                            </div>
                            <div class="restrictions">
                                <h4>Suitable for:</h4>
                                <p>${food.restrictions.map(r => r.replace(/([A-Z])/g, ' $1').trim()).join(', ')}</p>
                            </div>
                        </div>
                        <button class="btn btn-primary close-modal">Close</button>
                    </div>
                </div>
            `;
            
            // Add modal to page
            const modalContainer = document.createElement('div');
            modalContainer.innerHTML = modalHtml;
            document.body.appendChild(modalContainer);
            
            // Add modal styles
            const style = document.createElement('style');
            style.textContent = `
                .food-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2000;
                }
                .modal-content {
                    background: white;
                    padding: 30px;
                    border-radius: 12px;
                    max-width: 500px;
                    width: 90%;
                    max-height: 80vh;
                    overflow-y: auto;
                }
                .modal-content h3 {
                    margin-bottom: 20px;
                    color: var(--text-dark);
                }
                .modal-details {
                    margin-bottom: 20px;
                }
                .modal-details h4 {
                    margin: 15px 0 10px 0;
                    color: var(--text-dark);
                }
                .modal-details ul {
                    list-style: none;
                    padding: 0;
                }
                .modal-details li {
                    padding: 5px 0;
                    border-bottom: 1px solid #eee;
                }
                .close-modal {
                    width: 100%;
                    margin-top: 20px;
                }
            `;
            document.head.appendChild(style);
            
            // Close modal
            modalContainer.querySelector('.close-modal').addEventListener('click', () => {
                document.body.removeChild(modalContainer);
                document.head.removeChild(style);
            });
            
            // Close on background click
            modalContainer.querySelector('.food-modal').addEventListener('click', (e) => {
                if (e.target.classList.contains('food-modal')) {
                    document.body.removeChild(modalContainer);
                    document.head.removeChild(style);
                }
            });
        }
    };
    
    // Save selected foods
    function saveSelectedFoods() {
        const favorites = JSON.parse(localStorage.getItem('foodFavorites') || '[]');
        
        if (favorites.length === 0) {
            alert('Please add some foods to your favorites first!');
            return;
        }
        
        // Get favorite food details
        const favoriteFoods = [];
        favorites.forEach(foodId => {
            for (const category in foodDatabase) {
                const food = foodDatabase[category].find(f => f.id === foodId);
                if (food) {
                    favoriteFoods.push({
                        ...food,
                        category: category
                    });
                    break;
                }
            }
        });
        
        // Save to localStorage
        localStorage.setItem('savedFavorites', JSON.stringify(favoriteFoods));
        
        // Show success message
        alert(`Saved ${favoriteFoods.length} foods to your favorites! You can now create a custom plan with these foods.`);
        
        // Update goals achieved
        let goalsAchieved = parseInt(localStorage.getItem('goalsAchieved') || '0');
        goalsAchieved++;
        localStorage.setItem('goalsAchieved', goalsAchieved);
    }
    
    // Create custom plan
    function createCustomPlan() {
        const savedFavorites = JSON.parse(localStorage.getItem('savedFavorites') || '[]');
        
        if (savedFavorites.length === 0) {
            alert('Please save some favorite foods first!');
            return;
        }
        
        // Create a simple meal plan from favorites
        const mealPlan = {
            name: "Custom Plan from Favorites",
            meals: {
                breakfast: savedFavorites.filter(f => f.mealType.includes('breakfast')).slice(0, 3),
                lunch: savedFavorites.filter(f => f.mealType.includes('lunch')).slice(0, 3),
                dinner: savedFavorites.filter(f => f.mealType.includes('dinner')).slice(0, 3),
                snack: savedFavorites.filter(f => f.mealType.includes('snack')).slice(0, 2)
            },
            created: new Date().toLocaleDateString()
        };
        
        // Save custom plan
        localStorage.setItem('customMealPlan', JSON.stringify(mealPlan));
        
        // Show success message with plan details
        let message = `Custom meal plan created successfully!\n\n`;
        message += `Breakfast: ${mealPlan.meals.breakfast.length} items\n`;
        message += `Lunch: ${mealPlan.meals.lunch.length} items\n`;
        message += `Dinner: ${mealPlan.meals.dinner.length} items\n`;
        message += `Snacks: ${mealPlan.meals.snack.length} items\n\n`;
        message += `You can now view this plan in your dashboard.`;
        
        alert(message);
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);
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
            localStorage.removeItem('activityLevel');
            
            // Redirect to landing page
            window.location.href = 'index.html';
        });
    }
    
    // Load saved favorites on page load
    function loadSavedFavorites() {
        const favorites = JSON.parse(localStorage.getItem('foodFavorites') || '[]');
        
        // Update buttons for already favorited foods
        favorites.forEach(foodId => {
            const foodCard = document.querySelector(`.food-card[data-id="${foodId}"]`);
            if (foodCard) {
                const addButton = foodCard.querySelector('.food-btn.add');
                if (addButton) {
                    addButton.innerHTML = '<i class="fas fa-check"></i> Added';
                    addButton.classList.add('added');
                    addButton.disabled = true;
                }
            }
        });
    }
    
    // Initialize the page
    initializeFilters();
    filterAndDisplayFoods();
    loadSavedFavorites();
});