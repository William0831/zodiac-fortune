// Global Variables
let currentZodiac = null;
let isAudioPlaying = false;

// DOM Elements
const zodiacForm = document.getElementById('zodiacForm');
const inputSection = document.getElementById('inputSection');
const fortuneSection = document.getElementById('fortuneSection');
const zodiacAnalysis = document.getElementById('zodiacAnalysis');
const regenerateSection = document.getElementById('regenerateSection');
const audioToggle = document.getElementById('audioToggle');
const backgroundMusic = document.getElementById('backgroundMusic');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    // Setup audio control
    setupAudioControl();
    
    // Setup form submit event
    zodiacForm.addEventListener('submit', handleFormSubmit);
    
    // Add starry background effects
    createStars();
    
    // Add page loading animations
    addPageAnimations();
}

// Setup Audio Control
function setupAudioControl() {
    audioToggle.addEventListener('click', function() {
        if (isAudioPlaying) {
            backgroundMusic.pause();
            audioToggle.querySelector('.audio-icon').textContent = '🔇';
            isAudioPlaying = false;
        } else {
            backgroundMusic.play().catch(e => console.log('Audio playback failed:', e));
            audioToggle.querySelector('.audio-icon').textContent = '🔊';
            isAudioPlaying = true;
        }
    });
}

// Handle Form Submit
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(zodiacForm);
    const zodiacSign = formData.get('zodiacSign');
    const birthTime = formData.get('birthTime');
    const birthPlace = formData.get('birthPlace');
    
    if (!zodiacSign) {
        showNotification('Please select your zodiac sign', 'error');
        return;
    }
    
    // Generate fortune directly from selected zodiac sign
    generateFortune(zodiacSign, birthTime, birthPlace);
}

// Generate Fortune
function generateFortune(zodiacSign, birthTime, birthPlace) {
    currentZodiac = zodiacData[zodiacSign];
    
    // Show loading animation
    showLoading();
    
    // Simulate loading time
    setTimeout(() => {
        // Hide input section
        hideInputSection();
        
        // Display fortune
        displayFortune();
        
        // Display zodiac analysis
        displayZodiacAnalysis();
        
        // Show regenerate button
        showRegenerateButton();
        
        // Play sound effect
        playFortuneSound();
        
        // Add animation effects
        addFortuneAnimations();
        
    }, 2000);
}

// Show Loading Animation
function showLoading() {
    const btn = document.querySelector('.generate-btn');
    const btnText = btn.querySelector('.btn-text');
    btnText.innerHTML = '<span class="loading"></span> Generating Today\'s Fortune...';
    btn.disabled = true;
}

// Hide Input Section
function hideInputSection() {
    inputSection.style.display = 'none';
}

// Display Fortune
function displayFortune() {
    // Set zodiac symbol and name
    document.getElementById('zodiacSymbol').textContent = currentZodiac.symbol;
    document.getElementById('zodiacName').textContent = currentZodiac.name;
    
    // Set today's date
    const today = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const todayString = today.toLocaleDateString('en-US', options);
    document.getElementById('todayDate').textContent = todayString;
    
    // Generate fortune content
    const dailyFortune = getRandomFortune(currentZodiac.dailyFortune);
    const loveFortune = getRandomFortune(fortuneTemplates.love);
    const careerFortune = getRandomFortune(fortuneTemplates.career);
    const wealthFortune = getRandomFortune(fortuneTemplates.wealth);
    const healthFortune = getRandomFortune(fortuneTemplates.health);
    
    // Set fortune content
    document.getElementById('dailyFortune').textContent = dailyFortune;
    document.getElementById('loveFortune').textContent = loveFortune;
    document.getElementById('careerFortune').textContent = careerFortune;
    document.getElementById('wealthFortune').textContent = wealthFortune;
    document.getElementById('healthFortune').textContent = healthFortune;
    
    // Generate activity suggestions
    generateActivities();
    
    // Generate lucky color
    generateLuckyColor();
    
    // Show fortune section
    fortuneSection.style.display = 'block';
}

// Generate Activity Suggestions
function generateActivities() {
    const suggestedList = document.getElementById('suggestedActivities');
    const avoidedList = document.getElementById('avoidedActivities');
    
    // Clear lists
    suggestedList.innerHTML = '';
    avoidedList.innerHTML = '';
    
    // Get suggested activities
    const suggestedActivities = currentZodiac.suggestedActivities;
    const avoidedActivities = currentZodiac.avoidedActivities;
    
    // Add suggested activities
    suggestedActivities.forEach(activity => {
        const li = document.createElement('li');
        li.textContent = activity;
        li.style.animationDelay = `${Math.random() * 0.5}s`;
        suggestedList.appendChild(li);
    });
    
    // Add avoided activities
    avoidedActivities.forEach(activity => {
        const li = document.createElement('li');
        li.textContent = activity;
        li.style.animationDelay = `${Math.random() * 0.5}s`;
        avoidedList.appendChild(li);
    });
}

// Generate Lucky Color
function generateLuckyColor() {
    const colorDisplay = document.getElementById('luckyColor');
    const colorCircle = colorDisplay.querySelector('.color-circle');
    const colorDescription = colorDisplay.querySelector('.color-description');
    
    // Choose a lucky color from zodiac's lucky colors
    const luckyColorName = currentZodiac.luckyColors[Math.floor(Math.random() * currentZodiac.luckyColors.length)];
    
    // Get color information
    const colorInfo = Object.values(luckyColors).find(color => color.name === luckyColorName);
    
    if (colorInfo) {
        colorCircle.style.backgroundColor = colorInfo.hex;
        colorDescription.textContent = `${luckyColorName} - ${colorInfo.meaning}`;
    } else {
        // If color not found, use default color
        colorCircle.style.backgroundColor = '#8b5cf6';
        colorDescription.textContent = `${luckyColorName} - Brings good luck and positive energy`;
    }
}

// Display Zodiac Analysis
function displayZodiacAnalysis() {
    const analysisContent = document.getElementById('analysisContent');
    
    const analysis = `
        <div class="analysis-section">
            <h3>${currentZodiac.name} - ${currentZodiac.dateRange}</h3>
            <p><strong>Element:</strong> ${currentZodiac.element} | <strong>Quality:</strong> ${currentZodiac.quality} | <strong>Ruler:</strong> ${currentZodiac.ruler}</p>
            
            <h4>Personality Traits</h4>
            <p>${currentZodiac.personality}</p>
            
            <h4>Strengths</h4>
            <p>${currentZodiac.strengths.join(', ')}</p>
            
            <h4>Weaknesses</h4>
            <p>${currentZodiac.weaknesses.join(', ')}</p>
            
            <h4>Lucky Colors</h4>
            <p>${currentZodiac.luckyColors.join(', ')}</p>
            
            <h4>Unlucky Colors</h4>
            <p>${currentZodiac.unluckyColors.join(', ')}</p>
            
            <h4>Life Advice</h4>
            <p>As a ${currentZodiac.name}, you naturally possess ${currentZodiac.strengths[0]} and ${currentZodiac.strengths[1]} traits. In life, it's recommended to fully utilize these advantages while being mindful of avoiding ${currentZodiac.weaknesses[0]} tendencies. The ${currentZodiac.element} element gives you unique energy, allowing you to better achieve your goals under the protection of ${currentZodiac.ruler}.</p>
        </div>
    `;
    
    analysisContent.innerHTML = analysis;
    zodiacAnalysis.style.display = 'block';
}

// Show Regenerate Button
function showRegenerateButton() {
    regenerateSection.style.display = 'block';
}

// Show Input Section
function showInputSection() {
    inputSection.style.display = 'block';
    fortuneSection.style.display = 'none';
    zodiacAnalysis.style.display = 'none';
    regenerateSection.style.display = 'none';
    
    // Reset form
    zodiacForm.reset();
    
    // Reset button
    const btn = document.querySelector('.generate-btn');
    const btnText = btn.querySelector('.btn-text');
    btnText.textContent = 'Generate Today\'s Fortune';
    btn.disabled = false;
}

// Get Random Fortune
function getRandomFortune(fortunes) {
    return fortunes[Math.floor(Math.random() * fortunes.length)];
}

// Play Fortune Sound
function playFortuneSound() {
    // Add sound effect playback logic here
    console.log('Playing fortune sound effect');
}

// Add Fortune Animations
function addFortuneAnimations() {
    // Add animations to fortune cards
    const cards = document.querySelectorAll('.fortune-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('animate-in');
    });
    
    // Add animations to suggestion lists
    const listItems = document.querySelectorAll('.recommendation-list li');
    listItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('animate-in');
    });
}

// Create Starry Background
function createStars() {
    const starsContainer = document.querySelector('.stars');
    
    // Create more stars
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 3}s`;
        star.style.animationDuration = `${2 + Math.random() * 2}s`;
        starsContainer.appendChild(star);
    }
}

// Add Page Animations
function addPageAnimations() {
    // Add animation to title
    const title = document.querySelector('.title');
    title.style.opacity = '0';
    title.style.transform = 'translateY(-30px)';
    
    setTimeout(() => {
        title.style.transition = 'all 1s ease-out';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
    }, 500);
    
    // Add animation to input container
    const inputContainer = document.querySelector('.input-container');
    inputContainer.style.opacity = '0';
    inputContainer.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        inputContainer.style.transition = 'all 1s ease-out';
        inputContainer.style.opacity = '1';
        inputContainer.style.transform = 'translateY(0)';
    }, 800);
}

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'error' ? 'background: rgba(239, 68, 68, 0.9);' : 'background: rgba(139, 92, 246, 0.9);'}
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Hide notification
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS Animation Classes
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }
    
    .star {
        position: absolute;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        animation: twinkle 3s ease-in-out infinite;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style); 