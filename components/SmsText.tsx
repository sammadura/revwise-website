// The text a shop's customer gets, drawn as a bare message bubble in plain HTML and CSS.
//
// The wording is the app's own template, word for word (GHL-Rebuild
// src/workflows/ongoing-review-request.js, renderOngoingReviewSms):
//   Hi {firstName}! This is {ownerName}, thank you for choosing {businessName}. Would you
//   mind leaving us a review? We really appreciate it! Here's the link: {reviewUrl}
// The customer's first name is a sample. The owner, the shop and the link are shown as
// fill-ins, so no shop is made up. If the template changes in the app, change it here too.
const SAMPLE_FIRST_NAME = 'Dana';

function Fill({ children }: { children: string }) {
  return <span className="fill">{children}</span>;
}

export default function SmsText() {
  return (
    <figure className="sms" id="the-text">
      <p className="meta sms-top">Text message</p>
      <p className="bubble">
        Hi {SAMPLE_FIRST_NAME}! This is <Fill>your name</Fill>, thank you for choosing <Fill>your shop</Fill>. Would
        you mind leaving us a review? We really appreciate it! Here&apos;s the link:{' '}
        <Fill>your Google review link</Fill>
      </p>
      <figcaption>
        The exact text your customer gets, with your name and shop filled in. {SAMPLE_FIRST_NAME} is a sample first
        name.
      </figcaption>
    </figure>
  );
}
