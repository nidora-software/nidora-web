import React, { useState, useRef, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { collection, addDoc, Firestore, getFirestore } from "firebase/firestore";
import { initializeApp, getApps } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { useLanguage } from "../i18n/LanguageContext";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUv_XddKMRThA_8NZcowIrNp2c_s146oE",
  authDomain: "nidora-web.firebaseapp.com",
  projectId: "nidora-web",
  storageBucket: "nidora-web.appspot.com",
  messagingSenderId: "333137468007",
  appId: "1:333137468007:web:95a29f22c95d15d4b812c2",
  measurementId: "G-JKX9RDE3D6"
};

function getFirebaseDb(): Firestore {
  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  return getFirestore(app);
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [captchaVerified, setCaptchaVerified] = useState<boolean>(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const dbRef = useRef<Firestore | null>(null);
  const { t } = useLanguage();

  // Initialize Firebase lazily when this section mounts
  useEffect(() => {
    const db = getFirebaseDb();
    dbRef.current = db;
    const auth = getAuth();
    signInAnonymously(auth).catch((error) => {
      console.error("Authentication failed:", error);
    });
  }, []);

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
        const db = dbRef.current ?? getFirebaseDb();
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

        alert(t.contact.successAlert);
        setFormData({ name: "", email: "", message: "" });
        setCaptchaVerified(false);
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
      } catch (error) {
        console.error("Error sending message: ", error);
        alert(t.contact.errorAlert);
      }
    } else {
      alert(t.contact.captchaAlert);
    }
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
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey="6LcnslQdAAAAAHeswXVF33nz2ly10L-iiQoHSbaH"
                onChange={handleCaptchaChange}
                className="g-recaptcha"
              />
              <button type="submit">{t.contact.send}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
