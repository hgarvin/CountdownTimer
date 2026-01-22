// Get DOM elements
const targetDateInput = document.getElementById('target-date');
const eventNameInput = document.getElementById('event-name');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const countdownDisplay = document.getElementById('countdown-display');
const inputSection = document.querySelector('.input-section');
const eventTitle = document.getElementById('event-title');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const completionMessage = document.getElementById('completion-message');
const currentUrlEl = document.getElementById('current-url');

let countdownInterval = null;
let targetDate = null;

// Display current URL for embedding
currentUrlEl.textContent = window.location.href;

// Load saved countdown from localStorage
window.addEventListener('DOMContentLoaded', () => {
    const savedTarget = localStorage.getItem('countdownTarget');
    const savedEvent = localStorage.getItem('countdownEvent');
    
    if (savedTarget) {
        targetDate = new Date(savedTarget);
        if (targetDate > new Date()) {
            eventTitle.textContent = savedEvent || 'Counting down to...';
            inputSection.classList.add('hidden');
            countdownDisplay.classList.remove('hidden');
            startCountdown();
        } else {
            localStorage.removeItem('countdownTarget');
            localStorage.removeItem('countdownEvent');
        }
    }
});

// Start countdown button
startBtn.addEventListener('click', () => {
    const dateValue = targetDateInput.value;
    
    if (!dateValue) {
        alert('Please select a date and time!');
        return;
    }
    
    targetDate = new Date(dateValue);
    const now = new Date();
    
    if (targetDate <= now) {
        alert('Please select a future date and time!');
        return;
    }
    
    const eventName = eventNameInput.value.trim() || 'Counting down to...';
    eventTitle.textContent = eventName;
    
    // Save to localStorage
    localStorage.setItem('countdownTarget', targetDate.toISOString());
    localStorage.setItem('countdownEvent', eventName);
    
    // Show countdown, hide input
    inputSection.classList.add('hidden');
    countdownDisplay.classList.remove('hidden');
    completionMessage.classList.add('hidden');
    
    startCountdown();
});

// Reset button
resetBtn.addEventListener('click', () => {
    clearInterval(countdownInterval);
    countdownDisplay.classList.add('hidden');
    inputSection.classList.remove('hidden');
    targetDateInput.value = '';
    eventNameInput.value = '';
    localStorage.removeItem('countdownTarget');
    localStorage.removeItem('countdownEvent');
});

// Countdown logic
function startCountdown() {
    updateCountdown(); // Initial update
    
    countdownInterval = setInterval(() => {
        updateCountdown();
    }, 1000);
}

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;
    
    if (distance < 0) {
        clearInterval(countdownInterval);
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        completionMessage.classList.remove('hidden');
        localStorage.removeItem('countdownTarget');
        localStorage.removeItem('countdownEvent');
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Smooth number updates with animation
    updateNumberWithAnimation(daysEl, padZero(days));
    updateNumberWithAnimation(hoursEl, padZero(hours));
    updateNumberWithAnimation(minutesEl, padZero(minutes));
    updateNumberWithAnimation(secondsEl, padZero(seconds));
}

function updateNumberWithAnimation(element, newValue) {
    if (element.textContent !== newValue) {
        element.classList.add('updating');
        element.style.animation = 'numberChange 0.3s ease';
        element.textContent = newValue;
        
        setTimeout(() => {
            element.classList.remove('updating');
            element.style.animation = '';
        }, 300);
    }
}

function padZero(num) {
    return num.toString().padStart(2, '0');
}

// URL parameters support (for easy sharing)
const urlParams = new URLSearchParams(window.location.search);
const dateParam = urlParams.get('date');
const eventParam = urlParams.get('event');
const hideControls = urlParams.get('embed') === 'true' || urlParams.get('hideControls') === 'true';

// Detect if running in iframe (embedded in Miro or elsewhere)
const isEmbedded = window.self !== window.top || hideControls;

if (isEmbedded || hideControls) {
    document.body.classList.add('embed-mode');
    document.querySelector('.embed-info').style.display = 'none';
}

if (dateParam) {
    const paramDate = new Date(dateParam);
    if (paramDate > new Date()) {
        targetDate = paramDate;
        const eventName = eventParam ? decodeURIComponent(eventParam) : 'Counting down to...';
        eventTitle.textContent = eventName;
        
        // Auto-start countdown if date is provided
        if (isEmbedded || hideControls) {
            inputSection.classList.add('hidden');
            countdownDisplay.classList.remove('hidden');
            startCountdown();
        } else {
            targetDateInput.value = formatDateForInput(paramDate);
            if (eventParam) {
                eventNameInput.value = decodeURIComponent(eventParam);
            }
        }
    }
}

function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}
