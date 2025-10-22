// ===== NAVBAR FUNCTIONALITY =====

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.getElementById('navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== LOAD ADDRESSES =====
document.addEventListener('DOMContentLoaded', function() {
    loadAddresses();
});

async function loadAddresses() {
    try {
        const response = await fetch('/model-info');
        const data = await response.json();
        
        const addressSelect = document.getElementById('address');
        
        if (data.addresses && data.addresses.length > 0) {
            data.addresses.forEach(address => {
                const option = document.createElement('option');
                option.value = address;
                option.textContent = address;
                addressSelect.appendChild(option);
            });
        } else {
            // Add default addresses if none found
            const defaultAddresses = ['Shahran', 'Pardis', 'Shahrake Qods', 'Shahrake Gharb'];
            defaultAddresses.forEach(address => {
                const option = document.createElement('option');
                option.value = address;
                option.textContent = address;
                addressSelect.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error loading addresses:', error);
        // Add default addresses on error
        const addressSelect = document.getElementById('address');
        const defaultAddresses = ['Shahran', 'Pardis', 'Shahrake Qods', 'Shahrake Gharb'];
        defaultAddresses.forEach(address => {
            const option = document.createElement('option');
            option.value = address;
            option.textContent = address;
            addressSelect.appendChild(option);
        });
    }
}

// ===== FORM SUBMISSION =====
document.getElementById('predictionForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form values
    const area = document.getElementById('area').value;
    const room = document.getElementById('room').value;
    const address = document.getElementById('address').value;
    const parking = document.getElementById('parking').checked ? 'True' : 'False';
    const warehouse = document.getElementById('warehouse').checked ? 'True' : 'False';
    const elevator = document.getElementById('elevator').checked ? 'True' : 'False';
    
    // Validate
    if (!area || !room || !address) {
        showError('Please fill in all required fields');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    submitBtn.disabled = true;
    btnText.textContent = 'Predicting...';
    btnLoader.style.display = 'inline';
    
    // Prepare data
    const data = {
        area: parseFloat(area),
        room: parseInt(room),
        address: address,
        parking: parking,
        warehouse: warehouse,
        elevator: elevator
    };
    
    try {
        // Make prediction request
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Show results
            displayResults(result);
        } else {
            showError(result.error || 'An error occurred during prediction');
        }
    } catch (error) {
        showError('Network error. Please try again.');
        console.error('Error:', error);
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        btnText.textContent = 'Predict Price';
        btnLoader.style.display = 'none';
    }
});

// ===== DISPLAY RESULTS =====
function displayResults(result) {
    // Hide form and error cards
    document.getElementById('formCard').style.display = 'none';
    document.getElementById('errorCard').style.display = 'none';
    
    // Update result values
    document.getElementById('priceUSD').textContent = 
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(result.predicted_price_usd);
    
    document.getElementById('priceLocal').textContent = 
        new Intl.NumberFormat('en-US').format(result.predicted_price_local) + ' Rials';
    
    // Update model metrics
    if (result.model_metrics) {
        document.getElementById('r2Score').textContent = result.model_metrics.r2_score.toFixed(4);
        document.getElementById('rmse').textContent = result.model_metrics.rmse.toFixed(2);
        document.getElementById('mse').textContent = result.model_metrics.mse.toFixed(2);
    }
    
    // Show results card with animation
    const resultsCard = document.getElementById('resultsCard');
    resultsCard.style.display = 'block';
    resultsCard.classList.add('fade-in');
    
    // Scroll to results
    setTimeout(() => {
        resultsCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

// ===== SHOW ERROR =====
function showError(message) {
    // Hide form and results cards
    document.getElementById('formCard').style.display = 'none';
    document.getElementById('resultsCard').style.display = 'none';
    
    // Update error message
    document.getElementById('errorMessage').textContent = message;
    
    // Show error card with animation
    const errorCard = document.getElementById('errorCard');
    errorCard.style.display = 'block';
    errorCard.classList.add('fade-in');
    
    // Scroll to error
    setTimeout(() => {
        errorCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

// ===== HIDE ERROR =====
function hideError() {
    document.getElementById('errorCard').style.display = 'none';
    document.getElementById('formCard').style.display = 'block';
}

// ===== RESET FORM =====
function resetForm() {
    // Hide results card
    document.getElementById('resultsCard').style.display = 'none';
    
    // Show form card
    document.getElementById('formCard').style.display = 'block';
    
    // Reset form fields
    document.getElementById('predictionForm').reset();
    
    // Scroll to form
    setTimeout(() => {
        document.getElementById('formCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

// ===== INPUT VALIDATION =====
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
        if (this.value < 0) {
            this.value = 0;
        }
    });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(e) {
    // Escape key to reset or hide error
    if (e.key === 'Escape') {
        const resultsCard = document.getElementById('resultsCard');
        const errorCard = document.getElementById('errorCard');
        
        if (resultsCard.style.display !== 'none') {
            resetForm();
        } else if (errorCard.style.display !== 'none') {
            hideError();
        }
    }
});

// ===== SCROLL ANIMATIONS =====
// Add scroll reveal animations for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .step, .about-card');
    animateElements.forEach(el => observer.observe(el));
});

// ===== ACTIVE NAV LINK ON SCROLL =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== PREVENT FORM RESUBMISSION ON PAGE REFRESH =====
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

console.log('🏠 HousePredict initialized successfully!');
