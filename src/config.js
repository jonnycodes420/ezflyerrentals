// Edit these when you have the real details.

// HQ Rentals public booking page. Every Reserve button on the site goes here.
// Online booking is paused until the new reservation system launches (mid-December).
// Every Reserve button scrolls to the coming-soon panel on the homepage.
// HQ link, no longer used: https://ez-flyer-car-rentals.hqrentals.app/public/car-rental/reservations/step1?new=1&brand=sj1yp9p4-aomj-wkmt-njlh-v8olsu7e9ix6
export const BOOKING_URL = '/#reserve';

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
