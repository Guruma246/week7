// Click Event
const toggleBtn = document.getElementById('toggleBtn');
const message = document.getElementById('message');

toggleBtn.addEventListener('click', () => {
    message.classList.toggle('hidden');
    toggleBtn.textContent = message.classList.contains('hidden') ? 'Show Message' : 'Hide Message';
});

// Mouseover Event
const hoverText = document.getElementById('hoverText');
hoverText.addEventListener('mouseover', () => {
    hoverText.style.color = 'red';
});
hoverText.addEventListener('mouseout', () => {
    hoverText.style.color = 'darkblue';
});

// Keyboard Input Event
const nameInput = document.getElementById('nameInput');
const displayText = document.getElementById('displayText');

nameInput.addEventListener('input', () => {
    displayText.textContent = nameInput.value ? `Hello, ${nameInput.value}!` : 'Your name will appear here...';
});
