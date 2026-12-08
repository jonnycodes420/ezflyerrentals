import { mount } from './Legal';
import { PHONE, PHONE_HREF, EMAIL } from './config';

mount({
  title: 'EZ Flyer Car Rentals booking updates',
  children: (
    <>
      <p>EZ Flyer Car Rentals sends you text messages about your reservations, such as booking confirmations, vehicle pickup instructions and access codes, return reminders, late-return notices and receipts.</p>
      <p>You can cancel the SMS service at any time. Just text &ldquo;STOP&rdquo;. After you send the SMS message &ldquo;STOP&rdquo; to us, we will send you an SMS message to confirm that you have been unsubscribed. After this, you will no longer receive SMS messages from us. If you want to join again, just sign up as you did the first time and we will start sending SMS messages to you again.</p>
      <p>If you are experiencing issues with the messaging program you can reply with the keyword HELP for more assistance, or you can get help directly at <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or <a href={PHONE_HREF}>{PHONE}</a>.</p>
      <p>Carriers are not liable for delayed or undelivered messages.</p>
      <p>As always, message and data rates may apply for any messages sent to you from us and to us from you. Message frequency varies by reservation. If you have any questions about your text plan or data plan, it is best to contact your wireless provider.</p>
      <p>If you have any questions regarding privacy, please read our privacy policy: <a href="/privacy/">ezflyer.us/privacy</a></p>
    </>
  ),
});
