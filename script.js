// Basic prototype interactivity for Abeha's Beauty Spa Aesthetics

document.addEventListener('DOMContentLoaded', () => {
  // Simple tab switching for category filters
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // Placeholder for future real functionality
  console.log('Abeha\'s Beauty Spa Aesthetics - Frontend Prototype loaded');
});