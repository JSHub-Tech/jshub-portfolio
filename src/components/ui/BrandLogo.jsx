import { Link } from 'react-router-dom';

const sizes = {
  md: {
    icon: 'h-8 sm:h-9 w-auto',
    text: 'text-lg sm:text-xl',
    gap: 'gap-2.5',
  },
  lg: {
    icon: 'h-9 sm:h-10 md:h-11 w-auto',
    text: 'text-xl sm:text-2xl',
    gap: 'gap-2.5 sm:gap-3',
  },
};

export default function BrandLogo({ theme = 'light', size = 'md' }) {
  const src = theme === 'dark' ? '/WebsiteLogo.svg' : '/WebsiteLogoLight.svg';
  const textColor = theme === 'dark' ? 'text-white' : 'text-ink';
  const style = sizes[size] || sizes.md;

  return (
    <Link to="/" className={`inline-flex items-center ${style.gap} group shrink-0`}>
      <img
        src={src}
        alt="JSHub logo"
        className={`${style.icon} transition-transform duration-200 group-hover:scale-105`}
      />
      <span className={`font-display ${style.text} font-bold tracking-tight ${textColor}`}>
        JSHub
      </span>
    </Link>
  );
}
