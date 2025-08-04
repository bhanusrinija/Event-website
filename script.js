// Initialize AOS and Swiper
AOS.init({ duration: 1200, once: true, offset: 100, easing: 'ease-out-cubic' });

const showcaseSwiper = new Swiper('.showcase-slider', {
    effect: 'fade',
    speed: 1000,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    loop: true,
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Gallery handlers
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        console.log('Gallery item clicked');
    });
});

// Category Selection
const categoryBtns = document.querySelectorAll('.category-btn');
categoryBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        categoryBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const category = this.dataset.category;
        document.querySelectorAll('.event-types').forEach(et => {
            et.classList.remove('active');
        });
        document.querySelector(`.${category}-events`).classList.add('active');
    });
});

// Event Type Selection
const eventTypeOptions = document.querySelectorAll('.event-type-option');
eventTypeOptions.forEach(option => {
    option.addEventListener('click', function() {
        eventTypeOptions.forEach(opt => {
            opt.classList.remove('selected');
            opt.classList.remove('scale-in');
        });
        this.classList.add('selected');
        this.classList.add('scale-in');
    });
});

// Venue Selection
const venueOptions = document.querySelectorAll('.venue-option');
venueOptions.forEach(option => {
    option.addEventListener('click', function() {
        venueOptions.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// Guest Count Handlers
const numberInputs = document.querySelectorAll('.number-input');
numberInputs.forEach(input => {
    const minusBtn = input.querySelector('.minus');
    const plusBtn = input.querySelector('.plus');
    const inputField = input.querySelector('input');

    minusBtn.addEventListener('click', () => {
        const currentValue = parseInt(inputField.value);
        if (currentValue > 0) {
            inputField.value = currentValue - 1;
            inputField.dispatchEvent(new Event('change'));
        }
    });

    plusBtn.addEventListener('click', () => {
        const currentValue = parseInt(inputField.value);
        inputField.value = currentValue + 1;
        inputField.dispatchEvent(new Event('change'));
    });
});

// Cuisine Navigation and Selection System
const cuisineButtons = document.querySelectorAll('.cuisine-btn');
const subCuisineButtons = document.querySelectorAll('.sub-cuisine-btn');

// Function to handle cuisine button clicks
cuisineButtons.forEach(button => {
    button.addEventListener('click', function() {
        cuisineButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');

        const selectedCuisine = this.dataset.cuisine;
        
        document.querySelectorAll('.cuisine-option').forEach(option => {
            option.style.display = 'none';
        });

        const selectedOption = document.querySelector(`.cuisine-option[data-cuisine="${selectedCuisine}"]`);
        if (selectedOption) {
            selectedOption.style.display = 'block';
            
            const activeSubCuisine = selectedOption.querySelector('.sub-cuisine-btn.active');
            if (!activeSubCuisine) {
                const firstSubCuisineBtn = selectedOption.querySelector('.sub-cuisine-btn');
                if (firstSubCuisineBtn) {
                    firstSubCuisineBtn.click();
                }
            }
        }
    });
});

// Function to handle sub-cuisine button clicks
document.querySelectorAll('.sub-cuisine-btn').forEach(button => {
    button.addEventListener('click', function() {
        const parentCuisineOption = this.closest('.cuisine-option');
        const siblingButtons = parentCuisineOption.querySelectorAll('.sub-cuisine-btn');
        
        siblingButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');

        const selectedSubCuisine = this.dataset.subCuisine;
        
        parentCuisineOption.querySelectorAll('.sub-cuisine-option-grid').forEach(grid => {
            grid.style.display = 'none';
        });

        const selectedGrid = parentCuisineOption.querySelector(`.sub-cuisine-option-grid[data-sub-cuisine="${selectedSubCuisine}"]`);
        if (selectedGrid) {
            selectedGrid.style.display = 'grid';
        }
    });
});

// Dish Selection Handler
document.querySelectorAll('.dish-option').forEach(option => {
    option.addEventListener('click', function() {
        this.classList.toggle('selected');
        updateSelectedDishesCount();
    });
});

// Update selected dishes count
function updateSelectedDishesCount() {
    const selectedDishes = document.querySelectorAll('.dish-option.selected');
    const totalSelected = selectedDishes.length;
    
    const countDisplay = document.querySelector('.selected-dishes-count');
    if (countDisplay) {
        countDisplay.textContent = `Selected Dishes: ${totalSelected}`;
    }
}

// Calculate cuisine costs
function calculateCuisineCosts() {
    const selectedDishes = document.querySelectorAll('.dish-option.selected');
    let cuisineCosts = {
        veg: 0,
        nonveg: 0
    };

    selectedDishes.forEach(dish => {
        const isVeg = dish.closest('.sub-cuisine-option-grid').dataset.subCuisine === 'veg';
        const dishPrice = isVeg ? 35 : 45;
        
        if (isVeg) {
            cuisineCosts.veg += dishPrice;
        } else {
            cuisineCosts.nonveg += dishPrice;
        }
    });

    return cuisineCosts;
}

// Additional Services Selection
const addonOptions = document.querySelectorAll('.addon-option, .additional-addon-option');
addonOptions.forEach(option => {
    option.addEventListener('click', function() {
        this.classList.toggle('selected');
    });
});

// Budget Calculation
const calculateBtn = document.getElementById('calculateBudget');
calculateBtn.addEventListener('click', function() {
    // Get selected event type
    const selectedEventType = document.querySelector('.event-type-option.selected');
    const eventType = selectedEventType ? selectedEventType.dataset.value : null;

    // Get guest counts
    const totalGuests = parseInt(document.getElementById('No_Guests').value) || 0;
    const vegGuests = parseInt(document.getElementById('vegGuests').value) || 0;
    const nonVegGuests = parseInt(document.getElementById('nonVegGuests').value) || 0;

    // Get selected venue
    const selectedVenue = document.querySelector('.venue-option.selected');
    
    // Calculate venue cost
    let venueCost = 0;
    if (selectedVenue) {
        switch(selectedVenue.dataset.venue) {
            case 'hotel-ballroom': venueCost = totalGuests * 25; break;
            case 'garden': venueCost = totalGuests * 20; break;
            case 'banquet-hall': venueCost = totalGuests * 22; break;
            case 'beach': venueCost = totalGuests * 35; break;
        }
    }

    // Get cuisine costs
    const cuisineCosts = calculateCuisineCosts();
    const foodCost = cuisineCosts.veg + cuisineCosts.nonveg;

    // Calculate addons cost
    let addonsCost = 0;
    const selectedAddons = document.querySelectorAll('.addon-option.selected, .additional-addon-option.selected');
    selectedAddons.forEach(addon => {
        switch(addon.dataset.addon) {
            case 'welcome-drinks': addonsCost += totalGuests * 5; break;
            case 'live-counter': addonsCost += 300; break;
            case 'dessert-bar': addonsCost += totalGuests * 8; break;
            case 'midnight-snacks': addonsCost += totalGuests * 7; break;
            case 'photo-booth': addonsCost += 400; break;
            case 'live-music': addonsCost += 800; break;
            case 'transport': addonsCost += 400; break;
            case 'catering': addonsCost += totalGuests * 10; break;
            case 'security': addonsCost += 400; break;
        }
    });

    // Calculate event type specific costs
    let eventTypeCost = 0;
    if (eventType) {
        switch(eventType) {
            case 'wedding': eventTypeCost = totalGuests * 50; break;
            case 'birthday': eventTypeCost = totalGuests * 25; break;
            case 'anniversary': eventTypeCost = totalGuests * 30; break;
            case 'babyshower': eventTypeCost = totalGuests * 20; break;
            case 'conference': eventTypeCost = totalGuests * 45; break;
            case 'seminar': eventTypeCost = totalGuests * 35; break;
            case 'product-launch': eventTypeCost = totalGuests * 60; break;
            case 'corporate-party': eventTypeCost = totalGuests * 40; break;
        }
    }

    // Calculate total budget
    const totalBudget = venueCost + foodCost + addonsCost + eventTypeCost;

    // Generate breakdown
    let breakdown = `Event Budget Breakdown:\n\n`;
    breakdown += `Event Type: ${eventType ? eventType.charAt(0).toUpperCase() + eventType.slice(1) : 'Not selected'}\n`;
    breakdown += `Venue: ${selectedVenue ? selectedVenue.querySelector('span').textContent : 'Not selected'} - $${venueCost}\n\n`;
    
    breakdown += `Guest Information:\n`;
    breakdown += `Total Guests: ${totalGuests}\n`;
    breakdown += `Vegetarian Guests: ${vegGuests}\n`;
    breakdown += `Non-Vegetarian Guests: ${nonVegGuests}\n\n`;
    
    breakdown += `Food Cost Breakdown:\n`;
    breakdown += `Vegetarian Dishes Cost: $${cuisineCosts.veg}\n`;
    breakdown += `Non-Vegetarian Dishes Cost: $${cuisineCosts.nonveg}\n`;
    breakdown += `Total Food Cost: $${foodCost}\n`;

    const selectedDishes = document.querySelectorAll('.dish-option.selected');
    if (selectedDishes.length > 0) {
        breakdown += `\nSelected Dishes:\n`;
        selectedDishes.forEach(dish => {
            breakdown += `- ${dish.textContent.trim()}\n`;
        });
    }

    if (selectedAddons.length > 0) {
        breakdown += `\nSelected Add-ons:\n`;
        selectedAddons.forEach(addon => {
            breakdown += `- ${addon.querySelector('span').textContent}\n`;
        });
        breakdown += `Total Add-ons Cost: $${addonsCost}\n`;
    }

    breakdown += `\nEvent Type Specific Costs: $${eventTypeCost}\n`;
    breakdown += `\nTotal Estimated Budget: $${totalBudget}`;
    breakdown += `\nRecommended Budget Range: $${Math.floor(totalBudget * 0.9)} - $${Math.ceil(totalBudget * 1.1)}`;

    // Display the breakdown
    document.getElementById('breakdownDetails').innerText = breakdown;
    const budgetBreakdown = document.getElementById('budgetBreakdown');
    budgetBreakdown.style.display = 'block';
    budgetBreakdown.classList.add('fade-in-up');
    budgetBreakdown.scrollIntoView({ behavior: 'smooth' });
});

// Reset Calculator
const resetBtn = document.getElementById('resetCalculator');
resetBtn.addEventListener('click', function() {
    // Reset all selections
    document.querySelectorAll('.selected').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Reset guest counts
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.value = 0;
    });
    
    // Reset venue selection
    document.querySelectorAll('.venue-option').forEach(venue => {
        venue.classList.remove('selected');
    });
    
    // Reset dish selections
    document.querySelectorAll('.dish-option').forEach(dish => {
        dish.classList.remove('selected');
    });
    
    // Reset cuisine selections
    document.querySelectorAll('.cuisine-btn.active').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.querySelectorAll('.sub-cuisine-btn.active').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Hide breakdown
    const budgetBreakdown = document.getElementById('budgetBreakdown');
    budgetBreakdown.style.display = 'none';
    budgetBreakdown.classList.remove('fade-in-up');
    
    // Reset to first category
    const firstCategoryBtn = document.querySelector('.category-btn');
    if (firstCategoryBtn) {
        firstCategoryBtn.click();
    }
    
    // Reset cuisine count display
    const countDisplay = document.querySelector('.selected-dishes-count');
    if (countDisplay) {
        countDisplay.textContent = 'Selected Dishes: 0';
    }
});
