/* ==========================================================================
   THE KAHALA HOTEL & RESORT - BOOKING WIDGET LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const checkinInput = document.getElementById('checkinDate');
  const checkoutInput = document.getElementById('checkoutDate');
  const bookingForm = document.getElementById('heroBookingForm');
  const modalBookingForm = document.getElementById('modalBookingForm');

  // Set default dates (Check-in: Tomorrow, Check-out: 3 days after tomorrow)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const defaultCheckout = new Date(today);
  defaultCheckout.setDate(today.getDate() + 4);

  const formatDate = (d) => d.toISOString().split('T')[0];

  if (checkinInput && checkoutInput) {
    checkinInput.value = formatDate(tomorrow);
    checkinInput.min = formatDate(today);

    checkoutInput.value = formatDate(defaultCheckout);
    checkoutInput.min = formatDate(tomorrow);

    checkinInput.addEventListener('change', () => {
      const checkinDate = new Date(checkinInput.value);
      const minCheckout = new Date(checkinDate);
      minCheckout.setDate(checkinDate.getDate() + 1);
      
      checkoutInput.min = formatDate(minCheckout);
      if (new Date(checkoutInput.value) <= checkinDate) {
        checkoutInput.value = formatDate(minCheckout);
      }
    });
  }

  // Handle Form Submissions
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const checkin = checkinInput ? checkinInput.value : 'Upcoming';
    const checkout = checkoutInput ? checkoutInput.value : 'Departure';
    
    alert(`Searching luxury availability at The Kahala Hotel & Resort for:\n• Check-in: ${checkin}\n• Check-out: ${checkout}\n\nConnecting to luxury reservation system...`);
  };

  bookingForm?.addEventListener('submit', handleBookingSubmit);
  modalBookingForm?.addEventListener('submit', handleBookingSubmit);
});
