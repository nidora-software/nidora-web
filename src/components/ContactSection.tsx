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
    <section id="contact" className="section">
      <div className="section-content">
        <h2><FontAwesomeIcon icon={faEnvelope} /> Contact</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="text" id="name" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <input type="email" id="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <textarea id="message" name="message" placeholder="Message" value={formData.message} onChange={handleChange} rows={6} required></textarea>
          </div>
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey="6LcnslQdAAAAAHeswXVF33nz2ly10L-iiQoHSbaH"
            onChange={handleCaptchaChange}
            className="g-recaptcha"
          />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;