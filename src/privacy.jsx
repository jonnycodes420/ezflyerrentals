import { mount } from './Legal';
import { PHONE, PHONE_HREF, EMAIL } from './config';

mount({
  title: 'Privacy Policy',
  updated: 'December 8, 2026',
  children: (
    <>
      <p>EZ Flyer Car Rentals, LLC (&ldquo;EZ Flyer,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) rents vehicles at H.L. &ldquo;Sonny&rdquo; Callahan Airport (KCQF) in Fairhope, Alabama. This policy explains what information we collect when you use ezflyer.us or rent from us, and how we use it.</p>

      <h2>Information we collect</h2>
      <p>When you make a reservation we collect your name, email address, phone number, date of birth, driver&rsquo;s license details, proof of insurance, and payment information. We may also collect trip details you choose to share, such as your arrival time, tail number, and departure airport.</p>
      <p>To verify your identity, we may ask you to photograph your driver&rsquo;s license and take a selfie. This check is performed by our identity verification provider, which compares the two images. We receive the result and your license details, not the images.</p>
      <p>Our vehicles are equipped with GPS and telematics devices that record location, mileage, fuel level and vehicle condition during your rental. We use this to manage the fleet, calculate mileage and fuel charges, and protect our vehicles.</p>

      <h2>How we use it</h2>
      <p>We use your information to create and manage your reservation, verify that you are eligible to rent, process payment, contact you about your rental, and meet our legal and insurance obligations.</p>

      <h2>Text messages</h2>
      <p>If you provide your mobile number and agree to receive text messages, we send texts about your reservations, such as booking confirmations, vehicle pickup instructions and access codes, return reminders, late-return notices and receipts. You can opt out at any time by replying STOP. See our <a href="/sms-terms/">SMS Terms</a> for details.</p>
      <p>We do not sell, rent, or share your mobile number or SMS opt-in consent with third parties or affiliates for their marketing or promotional purposes.</p>

      <h2>How we share information</h2>
      <p>We share information only with the service providers that help us run the business, such as our reservation software, payment and identity verification provider, insurance verification provider, vehicle telematics provider, and messaging provider, and only as needed to provide those services. We may also disclose information when required by law or to protect our rights and property. We do not sell your personal information.</p>

      <h2>How we protect it</h2>
      <p>We use reasonable safeguards to protect your information and keep it only as long as we need it for the purposes above or as required by law.</p>

      <h2>Your choices</h2>
      <p>You can ask us to update or delete your information, or opt out of text messages, by contacting us.</p>

      <h2>Contact us</h2>
      <p>Questions about this policy? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call <a href={PHONE_HREF}>{PHONE}</a>.</p>
    </>
  ),
});
