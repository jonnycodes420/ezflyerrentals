// Edit these when you have the real details.

// Until the HQ Rentals booking page is ready, every Reserve button scrolls to
// the request form, which emails the request to BOOKING_EMAIL.
// When the HQ link arrives, set BOOKING_URL to it and the form can be swapped back.
export const BOOKING_URL = '/#reserve';
export const BOOKING_EMAIL = 'info@ezflyer.us';

export const PHONE = '478-973-0182';
export const PHONE_HREF = 'tel:+14789730182';
export const EMAIL = 'info@ezflyer.us';

// Daily rates, airport fees included, taxes extra.
export const VEHICLES = [
  { id: 'explorer', name: 'Ford Explorer', kind: 'Midsize premium SUV', rate: 229, specs: ['Up to 7 seats', 'Large cargo', 'Automatic'] },
  { id: 'bronco', name: 'Ford Bronco Sport', kind: 'Compact premium crossover', rate: 179, specs: ['5 seats', '4x4', 'Automatic'] },
];

// The actual cars on the lot, in the order they show on the site.
export const FLEET = [
  { vehicle: 'explorer', color: 'Blue', photo: '/cars/explorer-blue.jpg' },
  { vehicle: 'explorer', color: 'Black', photo: '/cars/explorer-black.jpg' },
  { vehicle: 'bronco', color: 'Black', photo: '/cars/bronco-sport-black.jpg' },
];
