// Get DOM elements
const counterValue = document.getElementById('counterValue');
const dots = document.getElementById('dots');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');
const incrementBtn = document.getElementById('incrementBtn');
const add5Btn = document.getElementById('add5Btn');
const add10Btn = document.getElementById('add10Btn');
const currentValue = document.getElementById('currentValue');
const totalActions = document.getElementById('totalActions');
const historySection = document.getElementById('historySection');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// Counter state
let count = 0;
let history = [];

// Update counter display
function updateCounter() {
    counterValue.textContent = count;
    currentValue.textContent = count;

    // Add pulse animation
    counterValue.classList.add('pulse');
    setTimeout(() => {
        counterValue.classList.remove('pulse');
    }, 300);

    // Update dots (max 10)
    const dotCount = Math.min(count, 10);
    dots.innerHTML = '';
    for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dots.appendChild(dot);
    }

    // Enable/disable decrement button
    decrementBtn.disabled = count === 0;
}

// Add to history
function addToHistory(action) {
    history.push(action);
    totalActions.textContent = history.length;

    // Update history display
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.innerHTML = `
                <span class="history-badge">#${history.length}</span>
                ${action}
            `;

    historyList.insertBefore(historyItem, historyList.firstChild);

    // Show history section if hidden
    if (history.length > 0) {
        historySection.classList.add('show');
    }

    // Keep only last 5 items visible
    while (historyList.children.length > 5) {
        historyList.removeChild(historyList.lastChild);
    }
}

// Event listeners
incrementBtn.addEventListener('click', () => {
    count++;
    updateCounter();
    addToHistory(`Incremented to ${count}`);
});

decrementBtn.addEventListener('click', () => {
    if (count > 0) {
        count--;
        updateCounter();
        addToHistory(`Decremented to ${count}`);
    }
});

resetBtn.addEventListener('click', () => {
    count = 0;
    updateCounter();
    addToHistory('Reset to 0');
});

add5Btn.addEventListener('click', () => {
    count += 5;
    updateCounter();
    addToHistory(`Added 5 to ${count}`);
});

add10Btn.addEventListener('click', () => {
    count += 10;
    updateCounter();
    addToHistory(`Added 10 to ${count}`);
});

clearHistoryBtn.addEventListener('click', () => {
    history = [];
    historyList.innerHTML = '';
    totalActions.textContent = '0';
    historySection.classList.remove('show');
});

// Initialize
updateCounter();
