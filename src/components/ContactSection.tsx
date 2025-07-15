import React, { useState, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { collection, addDoc, Firestore } from 'firebase/firestore';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

interface ContactFormProps {
  db: Firestore;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ db }) => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
  const [captchaVerified, setCaptchaVerified] = useState<boolean>(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCaptchaChange = (value: string | null) => {
    setCaptchaVerified(!!value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaVerified) {
      try {
        const ts = new Date();

        const emailBody = `
          <html>
            <body>
              <p>${formData.message}</p>
              <div>
                <span><strong>Name: </strong>${formData.name}</span>
                <br>
                <span><strong>Email: </strong>${formData.email}</span>
                <br>
                <span><strong>Timestamp: </strong>${ts}</span>
                <br>
              </div>
            </body>
          </html>
        `;

        await addDoc(collection(db, 'contactMessages'), {
          from: formData.email,
          replyTo: formData.email,
          name: formData.name,
          to: "eren@nidora.dev",
          message: {
            subject: `Contact Us <${formData.email}>`,
            html: emailBody,
          },
          timestamp: ts,
        });

        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
        setCaptchaVerified(false);
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
      } catch (error) {
        console.error('Error sending message: ', error);
        alert('Failed to send message. Please try again later.');
      }
    } else {
      alert('Please verify that you are not a robot.');
    }
  };

  return (
    <section id="contact" className="content-box contact-form">
      <h2><FontAwesomeIcon icon={faEnvelope} />&nbsp;Contact</h2>
      <form style={{ width: "100%" }} onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} required></textarea>
        </div>
        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey="6LcnslQdAAAAAHeswXVF33nz2ly10L-iiQoHSbaH"
          onChange={handleCaptchaChange}
          className="g-recaptcha"
        />
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default ContactForm;