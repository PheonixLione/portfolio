import './style.css';

// To enhance the jerky 12-15 fps 90s stop-motion feel, we can update positions 
// in a jerky manner if needed, but CSS steps() handle most of it.
// Let's implement a random snapping effect for the floating jagged shapes
const cyanJag = document.querySelector('.cyan-jag');
const limeJag = document.querySelector('.lime-jag');

setInterval(() => {
  if (cyanJag && limeJag) {
    // Snap cyan jagged shape to random slightly altered positions
    cyanJag.style.transform = `translate(${Math.random() * 20 - 10}px, ${Math.random() * 20 - 10}px) rotate(${Math.random() * 10 - 5}deg)`;
    limeJag.style.transform = `translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px) rotate(${Math.random() * 15 - 7.5}deg) scale(${1 + Math.random() * 0.1})`;
  }
}, 1000 / 12); // Stop-motion frame rate approximation

document.querySelectorAll('.floater').forEach(el => {
  el.style.animationName = 'float-rotate';
  el.style.animationDuration = `${5 + Math.random() * 5}s`;
  el.style.animationIterationCount = 'infinite';
  el.style.animationTimingFunction = 'steps(15, end)';
});
