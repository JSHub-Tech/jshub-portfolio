import { Link } from 'react-router-dom';

export default function BrandLogo({ theme = 'light' }) {
  const src = theme === 'dark' ? '/WebsiteLogo.svg' : '/WebsiteLogoLight.svg';
  const textColor = theme === 'dark' ? 'text-white' : 'text-ink';

  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group">
      <img
        src={src}
        alt="JSHub logo"
        className="h-8 w-auto transition-transform duration-200 group-hover:scale-105"
      />
      <span className={`font-display text-xl font-bold tracking-tight ${textColor}`}>
        JSHub
      </span>
    </Link>
  );
}
