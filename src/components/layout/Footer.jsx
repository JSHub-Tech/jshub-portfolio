import { Link } from 'react-router-dom';
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaTiktok,
  FaYoutube,
} from 'react-icons/fa6';
import { siteConfig } from '../../data/siteConfig';
import Container from '../ui/Container';
import BrandLogo from '../ui/BrandLogo';

const socialIconMap = {
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  X: FaXTwitter,
  TikTok: FaTiktok,
  YouTube: FaYoutube,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-canvas-dark text-stone-300 border-t border-stone-800">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-stone-800">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-4">
            <BrandLogo theme="dark" />
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              {siteConfig.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {siteConfig.socialLinks.map((social) => {
                const Icon = socialIconMap[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="w-9 h-9 rounded-full border border-stone-700 flex items-center justify-center text-stone-400 hover:text-white hover:border-stone-500 transition-colors"
                  >
                    {Icon ? <Icon className="w-3.5 h-3.5" /> : social.label[0]}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Company
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-stone-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-stone-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Legal
            </p>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.legalLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-stone-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Get in Touch
            </p>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>{siteConfig.location}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-stone-500">
          <p>© {year} {siteConfig.legalName}. All rights reserved.</p>
          <p>Digital Marketing • Creative • Growth</p>
        </div>
      </Container>
    </footer>
  );
}
