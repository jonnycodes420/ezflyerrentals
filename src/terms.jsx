import { mount } from './Legal';
import { PHONE, PHONE_HREF, EMAIL } from './config';

const Book = () => <a href="https://book.ezflyer.us">book.ezflyer.us</a>;
const Email = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
const Phone = () => <a href={PHONE_HREF}>{PHONE}</a>;

mount({
  title: 'Terms and Conditions',
  updated: 'December 8, 2026',
  children: (
    <>
      <p>These Terms and Conditions (&ldquo;Terms&rdquo;) apply to your use of <a href="https://ezflyer.us">ezflyer.us</a> and <Book /> (the &ldquo;Sites&rdquo;) and to reservations made with EZ Flyer Car Rentals, LLC (&ldquo;EZ Flyer,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;), which rents vehicles at H.L. &ldquo;Sonny&rdquo; Callahan Airport (KCQF) in Fairhope, Alabama. By using the Sites or making a reservation, you agree to these Terms.</p>

      <h2>1. Our service</h2>
      <p>We rent vehicles to customers arriving at or departing from Fairhope&rsquo;s airport. Reservations are made through our website, through partners such as FlightBridge, or with our staff, and are completed online using a private link we email to you. Vehicles are picked up and returned at the Flightline First building, at the front desk during business hours or through our key lockbox after hours.</p>

      <h2>2. Eligibility</h2>
      <p>To rent from us, each driver must be at least 21 years old, hold a valid driver&rsquo;s license, and have insurance that meets our requirements or purchase qualifying coverage. We may verify your identity, license and insurance, including by asking you to photograph your license and take a selfie, before confirming a reservation. We may decline or cancel a reservation if a driver does not meet these requirements.</p>

      <h2>3. Reservations and the Rental Agreement</h2>
      <p>Every rental is governed by our Rental Agreement, which you review and sign when you book. The Rental Agreement sets out your rights and obligations during the rental, including rates and fees, vehicle use, insurance and liability, late returns, damage, and dispute resolution. If these Terms and the Rental Agreement conflict, the Rental Agreement controls for your rental.</p>
      <p>You are responsible for the accuracy of the information you provide. You can update your contact details from your reservation page; changes to license or insurance details may require verification again.</p>

      <h2>4. Rates, payment and security deposit</h2>
      <p>Rates, fees and applicable taxes are shown before you confirm your reservation. Payment is made by card when you book. We also place a temporary security deposit hold on your card, which is released or applied after the rental as described in the Rental Agreement.</p>
      <p>When you book, you authorize us to charge your card on file after your rental for amounts owed under the Rental Agreement, such as late returns, fuel, extra mileage, tolls and citations, cleaning, lost keys and damage. We provide an itemized receipt for any such charge. Card payments are processed by our payment provider; we do not store your full card number.</p>

      <h2>5. Cancellations and no-shows</h2>
      <p>Cancellations and no-shows are governed by Section XV of the Rental Agreement. In summary: you may cancel at no charge at least 24 hours before your scheduled pickup time; cancellations less than 24 hours before pickup are charged one day at the daily rate plus applicable taxes; and if you do not pick up the vehicle within 24 hours after the scheduled pickup time, the reservation is treated as a no-show and charged as set out in the Rental Agreement. You can cancel from your reservation page or by contacting us.</p>

      <h2>6. Pickup, keys and access codes</h2>
      <p>Before pickup, we send you a one-time key access code for your reservation, to show at the Flightline First front desk during business hours or to open our key lockbox after hours. Your code is personal to your reservation and valid only for your rental. Do not share it with anyone who is not a driver on your reservation. You are responsible for the vehicle and its keys from pickup until you return them as instructed.</p>

      <h2>7. Returns, late returns and extensions</h2>
      <p>Please return the vehicle and keys by the scheduled return time and complete the drop-off steps on your reservation page. Late returns, extensions and related charges are governed by the Rental Agreement. You may request an extension from your reservation page, subject to availability.</p>

      <h2>8. Vehicle use and monitoring</h2>
      <p>You must use the vehicle only as permitted by the Rental Agreement. Our vehicles may be equipped with GPS and telematics devices that record location, mileage, fuel level and vehicle condition, as described in the Rental Agreement and our <a href="https://ezflyer.us/privacy">Privacy Policy</a>.</p>

      <h2>9. Text messages</h2>
      <p>If you choose to receive text messages, EZ Flyer Car Rentals booking updates sends texts about your reservation, such as booking confirmations, vehicle pickup instructions and access codes, return reminders, late-return notices and receipts. Text messages are optional and are not a condition of renting; customers who do not opt in receive email instead.</p>
      <p>Message frequency varies by reservation. Message and data rates may apply. Reply STOP to unsubscribe at any time, or HELP for help. You can also contact us at <Email /> or <Phone />. Carriers are not liable for delayed or undelivered messages. See our <a href="https://ezflyer.us/sms-terms/">SMS Terms</a> (<a href="https://ezflyer.us/sms-terms/">ezflyer.us/sms-terms</a>) for full details.</p>

      <h2>10. Email</h2>
      <p>We send reservation-related emails, such as confirmations, pickup instructions, reminders and receipts, to the email address you provide. These messages are part of providing your rental and are not marketing.</p>

      <h2>11. Privacy</h2>
      <p>Our <a href="https://ezflyer.us/privacy">Privacy Policy</a> (<a href="https://ezflyer.us/privacy">ezflyer.us/privacy</a>) explains what information we collect, how we use it, and who we share it with. We do not sell your personal information, and we do not sell, rent or share your mobile number or text-message consent with third parties or affiliates for their marketing or promotional purposes.</p>

      <h2>12. Use of the Sites</h2>
      <p>You agree to use the Sites only for lawful purposes and only to make or manage genuine reservations. You may not attempt to access another person&rsquo;s reservation, interfere with the Sites, or use automated means to access them. The Sites, our name and logo, and their content belong to EZ Flyer and may not be copied or used without our permission.</p>

      <h2>13. Disclaimers</h2>
      <p>The Sites are provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; We work to keep them accurate and available but do not guarantee that they will be uninterrupted or error-free. Vehicle availability is not guaranteed until your reservation is confirmed.</p>

      <h2>14. Limitation of liability</h2>
      <p>To the fullest extent permitted by law, EZ Flyer is not liable for indirect, incidental, special or consequential damages arising from your use of the Sites. Our responsibilities during a rental are governed by the Rental Agreement. Nothing in these Terms limits any rights you have that cannot be limited under applicable law.</p>

      <h2>15. Governing law and disputes</h2>
      <p>These Terms are governed by the laws of the State of Alabama. Disputes relating to a rental are resolved as set out in the Rental Agreement, including its dispute resolution and arbitration provisions.</p>

      <h2>16. Changes to these Terms</h2>
      <p>We may update these Terms from time to time. The &ldquo;Last updated&rdquo; date shows when they last changed. The version in effect when you make a reservation applies to that reservation.</p>

      <h2>17. Contact us</h2>
      <p>EZ Flyer Car Rentals, LLC<br />Email: <Email /><br />Phone: <Phone /><br />Website: <a href="https://ezflyer.us">ezflyer.us</a></p>
    </>
  ),
});
