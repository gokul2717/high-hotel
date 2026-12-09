import { PageRoute } from '../types/menu';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const QUICK_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'breakfast', label: 'Breakfast Menu' },
  { id: 'lunch', label: 'Lunch Menu' },
  { id: 'dinner', label: 'Dinner Menu' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="no-print bg-[#14241D] text-[#F5F8F6] py-12">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-[20px] leading-[26px] font-bold text-[#F5F8F6]">
            Spice Route Indian Hotel
          </h3>
          <p className="font-body text-[14px] leading-5 text-[#F5F8F6]/80">
            Authentic South Indian breakfast, lunch meals, and evening tiffin prepared fresh with traditional spices.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-[20px] leading-[26px] font-bold text-[#F5F8F6]">
            Quick Links
          </h3>
          <nav aria-label="Footer navigation" className="flex flex-col gap-1.5">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="font-body text-[14px] leading-5 text-[#F5F8F6]/80 hover:text-[#F5F8F6] transition-colors w-fit"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-[20px] leading-[26px] font-bold text-[#F5F8F6]">
            Contact
          </h3>
          <p className="font-body text-[14px] leading-5 text-[#F5F8F6]/80">
            42 Cathedral Road, Chennai 600086
          </p>
          <p className="font-body text-[14px] leading-5 text-[#F5F8F6]/80 tabular-nums">
            Phone: +91 44 2815 4321
          </p>
        </div>
      </div>
    </footer>
  );
}
