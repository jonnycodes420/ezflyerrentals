import { mount } from './Legal';
import { PHONE, PHONE_HREF, EMAIL } from './config';

mount({
  title: 'Text message updates for your reservation',
  children: (
    <>
      <p>When you reserve a car with EZ Flyer Car Rentals, through our website, FlightBridge or our staff, we email you a private link to complete your reservation. The first screen asks for your mobile phone number and gives you the option to receive text updates about your reservation, such as booking confirmations, vehicle pickup instructions and access codes, return reminders, late-return notices and receipts. Texts are optional; you can complete your reservation without them and receive email instead. You can turn texts on or off later from your reservation page, or reply STOP.</p>

      <h2>How you opt in</h2>
      <div className="optin-mock" aria-label="Example of the booking form's text message opt-in">
        <label className="optin-field">
          <span>Mobile phone</span>
          <input type="tel" placeholder="(555) 555-5555" autoComplete="off" />
        </label>
        <label className="optin-check">
          <input type="checkbox" />
          <span>I agree to receive text messages from EZ Flyer Car Rentals about my reservation, including pickup codes and return reminders. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help.</span>
        </label>
        <p className="optin-links">
          <a href="https://ezflyer.us/privacy">Privacy Policy</a>
          <a href="https://ezflyer.us/sms-terms/">SMS Terms</a>
        </p>
      </div>

      <h2>How to stop or get help</h2>
      <p>Reply STOP to any message to unsubscribe, or HELP for help. You can also contact us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or <a href={PHONE_HREF}>{PHONE}</a>.</p>
    </>
  ),
});
