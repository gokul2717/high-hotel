import { Calculator, Clock, Flame, Leaf, Phone, Utensils } from 'lucide-react';
import { PageRoute } from '../types/menu';

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <main className="flex-1">
      {/* Hero Section (55vh) */}
      <section className="min-h-[55vh] hero-overlay text-white flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-12 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A34E14] text-white font-label text-[12px] leading-4 font-semibold tracking-[0.25px]">
            <Flame className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Authentic South Indian Dining</span>
          </div>

          <h1 className="font-headline text-[32px] leading-[40px] md:text-[42px] md:leading-[48px] tracking-[-0.5px] font-bold text-white max-w-2xl text-balance">
            Spice Route Indian Hotel
          </h1>

          <p className="font-body text-[16px] leading-6 font-medium text-white/90 max-w-xl text-pretty">
            From steaming morning idlies and stone-ground dosas to banana-leaf lunch meals and flaky evening barottas — order across every meal session with instant GST billing.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('breakfast')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#A34E14] text-white font-label text-[14px] leading-5 font-semibold hover:bg-white hover:text-[#1B5E43] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Utensils className="w-4 h-4" aria-hidden="true" />
              <span>View Menu</span>
            </button>

            <a
              href="tel:+914428154321"
              className="inline-flex items-center gap-2 px-6 py-3 rounded border border-white text-white font-label text-[14px] leading-5 font-semibold hover:bg-white/15 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
        <div className="bg-white border border-[#D8E4DD] rounded-xl p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-4">
            <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.25px] font-bold text-[#14241D] text-balance">
              Traditional Kitchen, Instant Billing
            </h2>
            <p className="font-body text-[16px] leading-6 font-medium text-[#52665C] text-pretty">
              Established as a neighborhood favorite for travellers and families, Spice Route prepares every sambar, chutney, and masala fresh for each service. Our live menu calculator lets guests and front-desk staff build an itemized bill across Breakfast, Lunch, and Dinner in seconds.
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-[#F5F8F6] border border-[#D8E4DD] rounded-xl p-4 flex flex-col gap-1.5">
              <Leaf className="w-6 h-6 text-[#1B5E43] mb-1" aria-hidden="true" />
              <span className="font-headline text-[20px] leading-[26px] font-bold text-[#14241D]">
                Freshly Ground
              </span>
              <span className="font-body text-[14px] leading-5 text-[#52665C]">
                Stone-ground idly &amp; dosa batter daily
              </span>
            </div>

            <div className="bg-[#F5F8F6] border border-[#D8E4DD] rounded-xl p-4 flex flex-col gap-1.5">
              <Calculator className="w-6 h-6 text-[#1B5E43] mb-1" aria-hidden="true" />
              <span className="font-headline text-[20px] leading-[26px] font-bold text-[#14241D]">
                5% GST Ready
              </span>
              <span className="font-body text-[14px] leading-5 text-[#52665C]">
                Shared cart across all meal pages
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Service Hours Section */}
      <section id="hours" className="max-w-7xl mx-auto px-4 lg:px-6 pb-12">
        <div className="bg-white border border-[#D8E4DD] rounded-xl p-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E9F0EC] flex items-center justify-center text-[#1B5E43] shrink-0">
              <Clock className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-headline text-[26px] leading-8 font-bold text-[#14241D]">
                Daily Kitchen Hours
              </h2>
              <p className="font-body text-[14px] leading-5 text-[#52665C]">
                Open 7 days a week for dine-in, room service, and takeaway billing.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('breakfast')}
              className="text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E43] rounded p-1"
            >
              <span className="font-label text-[12px] leading-4 font-semibold tracking-[0.25px] text-[#52665C] block group-hover:text-[#1B5E43]">
                Breakfast
              </span>
              <span className="font-body text-[16px] leading-6 font-medium text-[#14241D] tabular-nums group-hover:underline">
                7:00 AM – 11:00 AM
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('lunch')}
              className="text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E43] rounded p-1"
            >
              <span className="font-label text-[12px] leading-4 font-semibold tracking-[0.25px] text-[#52665C] block group-hover:text-[#1B5E43]">
                Lunch
              </span>
              <span className="font-body text-[16px] leading-6 font-medium text-[#14241D] tabular-nums group-hover:underline">
                12:00 PM – 3:30 PM
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('dinner')}
              className="text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E43] rounded p-1"
            >
              <span className="font-label text-[12px] leading-4 font-semibold tracking-[0.25px] text-[#52665C] block group-hover:text-[#1B5E43]">
                Dinner
              </span>
              <span className="font-body text-[16px] leading-6 font-medium text-[#14241D] tabular-nums group-hover:underline">
                7:00 PM – 11:00 PM
              </span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
