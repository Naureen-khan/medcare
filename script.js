// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signup-form');
  
    form.addEventListener('submit', function (e) {
      e.preventDefault(); // Prevent the form from submitting normally
  
      // Collect form data
      const formData = new FormData(form);
      const data = {};
      formData.forEach((value, key) => {
        data[key] = value;
      });
  
      // Simple password match check