import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "../i18n/LanguageContext";

/** Where the contact form's mail goes; shown next to the form so visitors can also write by hand. */
const CONTACT_EMAIL = "eren@nidora.dev";

interface FormData {
  name: string;
  email: string;
  message: string;
}

/**
 * Builds the mailto: url the form hands to the visitor's mail app: subject and a body that
 * carries the message plus the sender's name and address, so nothing is sent by the site
 * itself and nothing needs a backend, a captcha or a database.
 */
function contactMailto(to: string, data: FormData): string {
  const subject = `Website contact from ${data.name.trim()}`;
  const body = `${data.message.trim()}\n\n--\n${data.name.trim()}\n${data.email.trim()}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const { t } = useLanguage();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Opens the default mail app with everything filled in; the visitor reviews and sends from there.
    window.location.href = contactMailto(CONTACT_EMAIL, formData);
  };

  const mapWrapperRef = useRef<HTMLDivElement>(null);
  const [mapVisible, setMapVisible] = useState(false);

  useEffect(() => {
    const el = mapWrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="section">
      <div className="section-content">
        <h2>{t.contact.heading}</h2>
        <div className="contact-columns">
          <div className="contact-map-column">
            <div className="contact-map-wrapper" ref={mapWrapperRef}>
              {mapVisible && (
                <iframe
                  title={t.contact.mapTitle}
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d942.5228628560977!2d26.65491814495326!3d38.31669251909279!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14bb91b5f9270345%3A0xb1759e5ce7998179!2sBili%C5%9Fim%20Vadisi%20%C4%B0zmir!5e0!3m2!1sen!2sus!4v1771608481048!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: "calc(var(--radius) - 2px)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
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
              <p>{t.contact.address}</p>
            </div>
          </div>
          <div className="contact-form-column">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder={t.contact.name}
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
                  placeholder={t.contact.email}
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  id="message"
                  name="message"
                  placeholder={t.contact.message}
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  required
                ></textarea>
              </div>
              <button type="submit">{t.contact.send}</button>
              <p className="contact-fallback">
                {t.contact.orWrite}{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
