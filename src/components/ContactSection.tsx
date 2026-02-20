import React, { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { collection, addDoc, Firestore } from "firebase/firestore";

interface ContactFormProps {
  db: Firestore;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ db }) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [captchaVerified, setCaptchaVerified] = useState<boolean>(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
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

        await addDoc(collection(db, "contactMessages"), {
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

        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
        setCaptchaVerified(false);
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
      } catch (error) {
        console.error("Error sending message: ", error);
        alert("Failed to send message. Please try again later.");
      }
    } else {
      alert("Please verify that you are not a robot.");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="section-content">
        <h2>Contact</h2>
        <div className="contact-columns">
          <div className="contact-map-column">
            <div className="contact-map-wrapper">
              <iframe
                title="Nidora Office Location"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d942.5228628560977!2d26.65491814495326!3d38.31669251909279!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14bb91b5f9270345%3A0xb1759e5ce7998179!2sBili%C5%9Fim%20Vadisi%20%C4%B0zmir!5e0!3m2!1sen!2sus!4v1771608481048!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "calc(var(--radius) - 2px)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="contact-address">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <p>
                İzmir Teknoloji Üssü, Gülbahçe, İçmeler Caddesi, 35433
                Urla/İzmir, Türkiye
              </p>
            </div>
          </div>
          <div className="contact-form-column">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  id="message"
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  required
                ></textarea>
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
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
