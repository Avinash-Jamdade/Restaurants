/* 
   ==========================================================================
   THE GREEN GAZEBO - RESERVATION HANDLER
   Author: Senior Full-Stack Developer & Brand Designer
   Description: Reservation form validation, table selector, feedback toast.
   ========================================================================== 
*/

document.addEventListener('DOMContentLoaded', () => {
  const reservationForm = document.getElementById('reservation-form');
  const seatingTables = document.querySelectorAll('.seating-table.available');
  const selectedTableInput = document.getElementById('selected-table-id');
  const dateInput = document.getElementById('res-date');

  // Prevent past dates in date input
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // --- 1. SEATING VISUALIZER ---
  seatingTables.forEach(table => {
    table.addEventListener('click', () => {
      // Toggle selected class on sibling tables
      seatingTables.forEach(t => t.classList.remove('selected'));
      
      table.classList.add('selected');
      const tableId = table.getAttribute('data-table');
      
      if (selectedTableInput) {
        selectedTableInput.value = tableId;
      }
      
      showToast('Table Selected', `You have chosen Table ${tableId} (Gazebo seating)`, 'success');
    });
  });

  // --- 2. FORM VALIDATION & SUBMISSION ---
  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;

      // Validate inputs
      const name = document.getElementById('res-name');
      const phone = document.getElementById('res-phone');
      const email = document.getElementById('res-email');
      const guests = document.getElementById('res-guests');
      const date = document.getElementById('res-date');
      const time = document.getElementById('res-time');

      // Helper reset
      const resetError = (input) => {
        const group = input.closest('.form-group');
        if (group) group.classList.remove('has-error');
      };
      
      const setError = (input) => {
        const group = input.closest('.form-group');
        if (group) group.classList.add('has-error');
        isValid = false;
      };

      [name, phone, email, guests, date, time].forEach(resetError);

      // Name check
      if (!name.value.trim() || name.value.trim().length < 3) setError(name);
      
      // Phone check (Indian phone structure: 10 digits)
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(phone.value.trim())) setError(phone);

      // Email check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) setError(email);

      // Guests check
      if (!guests.value || guests.value < 1 || guests.value > 12) setError(guests);

      // Date check
      if (!date.value) setError(date);

      // Time check
      if (!time.value) setError(time);

      if (!isValid) {
        showToast('Validation Error', 'Please check the highlighted fields and try again.', 'error');
        return;
      }

      // Simulation of submission
      const submitBtn = reservationForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span class="loader-spinner" style="width: 20px; height: 20px; border-width: 2px; display: inline-block; vertical-align: middle; margin-right: 8px;"></span>
        Booking Table...
      `;

      setTimeout(() => {
        // Success response
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        const tableText = selectedTableInput && selectedTableInput.value 
          ? `Table ${selectedTableInput.value}` 
          : 'a premium Gazebo table';

        showToast(
          'Reservation Confirmed!', 
          `Reserved ${tableText} for ${guests.value} guests on ${date.value} at ${time.value}. Details sent to ${email.value}`, 
          'success'
        );

        // Reset elements
        reservationForm.reset();
        seatingTables.forEach(t => t.classList.remove('selected'));
        if (selectedTableInput) selectedTableInput.value = '';
        
        // Prevent date min reset removal
        if (dateInput) {
          const today = new Date().toISOString().split('T')[0];
          dateInput.setAttribute('min', today);
        }
      }, 1800);
    });
  }
});
