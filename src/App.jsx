import { useState } from 'react';
import { FaInstagram, FaFacebookF, FaWhatsapp, FaLinkedinIn } from 'react-icons/fa';
import { HiEnvelope, HiCheckBadge } from 'react-icons/hi2';
import './App.css';

const PROFILE = {
  name: 'SAI SUNDAR',
  verified: true,
  tagline: 'Software Developer • Tech Enthusiast',
  avatar: '/avatar.jpg',
  socialIcons: [
    { name: 'Instagram', url: 'https://instagram.com', Icon: FaInstagram },
    { name: 'Facebook', url: 'https://facebook.com', Icon: FaFacebookF },
    { name: 'WhatsApp', url: 'https://wa.me', Icon: FaWhatsapp },
    { name: 'LinkedIn', url: 'https://linkedin.com', Icon: FaLinkedinIn },
    { name: 'Email', url: 'mailto:saisundarskd@gmail.com', Icon: HiEnvelope }
  ],
  links: [
    { label: 'Instagram', url: 'https://instagram.com' },
    { label: 'Facebook', url: 'https://facebook.com' },
    { label: 'WhatsApp Chat', url: 'https://wa.me' },
    { label: 'LinkedIn Profile', url: 'https://linkedin.com' },
    { label: 'Email Me', url: 'mailto:saisundarskd@gmail.com' }
  ]
};

export default function App() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="merlin-page">
      <div className="merlin-container">
        {/* Large Editorial Portrait Photo (Merlin Signature Style) */}
        <div className="merlin-hero-frame">
          <img src={PROFILE.avatar} alt={PROFILE.name} className="merlin-hero-img" />
        </div>

        {/* Name + Verified Badge */}
        <div className="merlin-name-row">
          <h1 className="merlin-name">{PROFILE.name}</h1>
          {PROFILE.verified && <HiCheckBadge className="merlin-verified" />}
        </div>

        {/* Clean Bio / Tagline */}
        <p className="merlin-bio">{PROFILE.tagline}</p>

        {/* Minimalist Dark Social Icon Row */}
        <div className="merlin-icon-row">
          {PROFILE.socialIcons.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              title={item.name}
              className="merlin-icon-link"
            >
              <item.Icon size={21} />
            </a>
          ))}
        </div>

        {/* Compact Pop-Bar Toggle */}
        <button
          className="merlin-toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Hide Links' : 'Connect With Me'}
        </button>

        {/* Smooth Pop-Out Full-Pill Link Stack */}
        <div className={`merlin-drawer ${isOpen ? 'open' : ''}`}>
          <div className="merlin-links-stack">
            {PROFILE.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="merlin-pill-link"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
