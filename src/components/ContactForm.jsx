import { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);

    try {
      await fetch('/', {
        method: 'POST',
        body: formData,
      });
      setSubmitted(true);
      form.reset();
    } catch (error) {
      setSubmitted(false);
    }
  };

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="card border border-border p-6"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don’t fill this out if you’re human: <input name="bot-field" />
        </label>
      </p>
      <div className="grid gap-4">
        <div>
          <label className="text-sm font-semibold">Name *</label>
          <input
            name="name"
            required
            className="mt-2 w-full rounded-lg border border-border px-4 py-3 text-sm"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Phone Number *</label>
          <input
            name="phone"
            required
            pattern="[0-9]{10}"
            className="mt-2 w-full rounded-lg border border-border px-4 py-3 text-sm"
            placeholder="10-digit phone number"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Email</label>
          <input
            type="email"
            name="email"
            className="mt-2 w-full rounded-lg border border-border px-4 py-3 text-sm"
            placeholder="luckyjain02@gmail.com"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Product Interest</label>
          <select name="interest" className="mt-2 w-full rounded-lg border border-border px-3 py-3 text-sm">
            <option>General Enquiry</option>
            <option>New Phone Purchase</option>
            <option>Repair Service</option>
            <option>Exchange</option>
            <option>Accessories</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">Message *</label>
          <textarea
            name="message"
            required
            rows="4"
            className="mt-2 w-full rounded-lg border border-border px-4 py-3 text-sm"
            placeholder="Tell us about your requirement"
          />
        </div>
        <button type="submit" className="btn-primary">Send Message</button>
        {submitted && (
          <div className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Thank you! We'll contact you within 2 hours.
          </div>
        )}
      </div>
    </form>
  );
}
