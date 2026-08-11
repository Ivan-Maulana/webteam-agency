/* ==========================================================================
   THE MULIA HOTELS & RESORTS - BOOKING ENGINE & RESERVATION JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Guest Counter State
  let adults = 2;
  let children = 0;

  const adultCountEl = document.getElementById('adult-count');
  const childCountEl = document.getElementById('child-count');
  const guestDisplayEl = document.getElementById('guest-display-text');
  const guestDropdown = document.getElementById('guest-dropdown');
  const guestPickerWrap = document.getElementById('guest-picker');

  // Toggle Guest Dropdown
  if (guestPickerWrap && guestDropdown) {
    guestPickerWrap.addEventListener('click', (e) => {
      e.stopPropagation();
      guestDropdown.classList.toggle('active');
    });

    document.addEventListener('click', () => {
      guestDropdown.classList.remove('active');
    });

    guestDropdown.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  // Adult +/-
  const btnMinusAdult = document.getElementById('minus-adult');
  const btnPlusAdult = document.getElementById('plus-adult');

  if (btnMinusAdult && btnPlusAdult) {
    btnMinusAdult.addEventListener('click', () => {
      if (adults > 1) {
        adults--;
        updateGuestDisplay();
      }
    });

    btnPlusAdult.addEventListener('click', () => {
      if (adults < 6) {
        adults++;
        updateGuestDisplay();
      }
    });
  }

  // Child +/-
  const btnMinusChild = document.getElementById('minus-child');
  const btnPlusChild = document.getElementById('plus-child');

  if (btnMinusChild && btnPlusChild) {
    btnMinusChild.addEventListener('click', () => {
      if (children > 0) {
        children--;
        updateGuestDisplay();
      }
    });

    btnPlusChild.addEventListener('click', () => {
      if (children < 4) {
        children++;
        updateGuestDisplay();
      }
    });
  }

  function updateGuestDisplay() {
    if (adultCountEl) adultCountEl.textContent = adults;
    if (childCountEl) childCountEl.textContent = children;
    
    let text = `${adults} Adult${adults > 1 ? 's' : ''}`;
    if (children > 0) {
      text += `, ${children} Child${children > 1 ? 'ren' : ''}`;
    }
    if (guestDisplayEl) guestDisplayEl.textContent = text;
  }

  // Date Range Defaults
  const dateInput = document.getElementById('date-range-input');
  if (dateInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 2);

    const formatDate = (d) => {
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const year = String(d.getFullYear()).slice(-2);
      return `${month}/${day}/${year}`;
    };

    dateInput.value = `${formatDate(today)} - ${formatDate(tomorrow)}`;
  }

  // Modal Reservation Drawer Logic
  const modalBackdrop = document.getElementById('booking-modal');
  const btnCheckAvailabilityList = document.querySelectorAll('.trigger-booking-modal');
  const btnCloseModal = document.getElementById('close-modal-btn');

  btnCheckAvailabilityList.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const propertySelect = document.getElementById('property-select');
      const selectedProp = propertySelect ? propertySelect.options[propertySelect.selectedIndex].text : 'The Mulia';
      
      const modalPropTitle = document.getElementById('modal-property-title');
      if (modalPropTitle) modalPropTitle.textContent = selectedProp;

      if (modalBackdrop) {
        modalBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (window.lenis) window.lenis.stop();
      }
    });
  });

  if (btnCloseModal && modalBackdrop) {
    btnCloseModal.addEventListener('click', () => {
      modalBackdrop.classList.remove('open');
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();
    });

    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        modalBackdrop.classList.remove('open');
        document.body.style.overflow = '';
        if (window.lenis) window.lenis.start();
      }
    });
  }

  // Confirm Reservation Action
  const reserveButtons = document.querySelectorAll('.btn-reserve-room');
  reserveButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const roomName = btn.getAttribute('data-room-name') || 'Luxury Suite';
      alert(`Thank you for selecting ${roomName}! Redirecting to secure reservation checkout...`);
      if (modalBackdrop) {
        modalBackdrop.classList.remove('open');
        document.body.style.overflow = '';
        if (window.lenis) window.lenis.start();
      }
    });
  });
});
