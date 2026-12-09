// Booking/order WhatsApp number: India country code 91 + the supplied 10-digit number.
const BUSINESS_WHATSAPP = '919226947067';

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function () {
  const isOpen = navLinks.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Menu band karein' : 'Menu kholein');
});

navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-photo-slot]').forEach(function (input) {
  input.addEventListener('change', function () {
    const file = input.files && input.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      window.alert('Mehndi design ke liye image file chunein.');
      input.value = '';
      return;
    }

    const frame = input.closest('.photo-frame');
    let image = frame.querySelector('img');
    if (!image) {
      image = document.createElement('img');
      image.alt = 'Uploaded mehndi design';
      frame.appendChild(image);
    }
    if (image.dataset.objectUrl) URL.revokeObjectURL(image.dataset.objectUrl);
    image.dataset.objectUrl = URL.createObjectURL(file);
    image.src = image.dataset.objectUrl;
    frame.classList.add('has-photo');
    frame.querySelector('.photo-label').textContent = file.name;
  });
});

const bookingForm = document.getElementById('bookingForm');
const setupNote = document.getElementById('setupNote');
const cleanNumber = BUSINESS_WHATSAPP.replace(/\D/g, '');

bookingForm.addEventListener('submit', function (event) {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  if (!/^\d{10,15}$/.test(cleanNumber)) {
    setupNote.textContent = 'WhatsApp number setup nahi hai. Website owner se sampark karein.';
    return;
  }

  const customerName = document.getElementById('customerName').value.trim();
  const service = document.getElementById('bookingService').value;
  const eventDate = document.getElementById('eventDate').value;
  const lines = [
    'Namaste Saniya! Mehndi booking ke liye request bhej rahi/raha hoon.',
    'Naam: ' + customerName,
    'Design: ' + service,
    eventDate ? 'Event date: ' + eventDate : ''
  ].filter(Boolean);
  const link = 'https://wa.me/' + cleanNumber + '?text=' + encodeURIComponent(lines.join('\n'));
  window.open(link, '_blank', 'noopener,noreferrer');
});

document.getElementById('year').textContent = String(new Date().getFullYear());
