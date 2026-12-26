import { useState } from 'react';
import {
  Check,
  EyeOff,
  Handshake,
  Heart,
  MessageSquareText,
  Radio,
  Search,
  Shield,
  ShieldBan,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Video,
} from 'lucide-react';
import {
  ChimpooBirdIllustration,
  ChimpooFooterLockup,
  PlayTriangleIcon,
} from './components/ChimpooLogo';
import { DownloadModal } from './components/DownloadModal';
import {
  EXPERIENCE_CARDS,
  ExperienceCard,
  PRIVACY_CHECKLIST,
  TRUST_PILLARS,
  TrustPillar,
} from './data/chimpooData';

const EXPERIENCE_ICON_STYLES: Record<
  ExperienceCard['id'],
  {
    Icon: typeof Target;
    container: string;
    iconColor: string;
  }
> = {
  'smart-matching': {
    Icon: Target,
    container: 'from-[#0284C7]/25 to-[#2563EB]/15 border-[#38BDF8]/35',
    iconColor: 'text-[#38BDF8]',
  },
  'private-video-calls': {
    Icon: Video,
    container: 'from-[#2563EB]/25 to-[#1D4ED8]/15 border-[#60A5FA]/35',
    iconColor: 'text-[#60A5FA]',
  },
  'view-once-photos': {
    Icon: EyeOff,
    container: 'from-[#0EA5E9]/25 to-[#6366F1]/15 border-[#7DD3FC]/35',
    iconColor: 'text-[#7DD3FC]',
  },
  'privacy-protection': {
    Icon: ShieldCheck,
    container: 'from-[#0284C7]/25 to-[#0EA5E9]/15 border-[#38BDF8]/35',
    iconColor: 'text-[#38BDF8]',
  },
  'meaningful-connections': {
    Icon: Heart,
    container: 'from-[#38BDF8]/25 to-[#3B82F6]/15 border-[#7DD3FC]/35',
    iconColor: 'text-[#7DD3FC]',
  },
  'conversation-starters': {
    Icon: MessageSquareText,
    container: 'from-[#0EA5E9]/25 to-[#2563EB]/15 border-[#38BDF8]/35',
    iconColor: 'text-[#38BDF8]',
  },
  'advanced-search-filters': {
    Icon: SlidersHorizontal,
    container: 'from-[#1D4ED8]/25 to-[#0284C7]/15 border-[#60A5FA]/35',
    iconColor: 'text-[#60A5FA]',
  },
  'online-now': {
    Icon: Radio,
    container: 'from-[#06B6D4]/25 to-[#0284C7]/15 border-[#22D3EE]/35',
    iconColor: 'text-[#22D3EE]',
  },
  'block-report-protection': {
    Icon: ShieldBan,
    container: 'from-[#2563EB]/25 to-[#0F172A]/40 border-[#60A5FA]/35',
    iconColor: 'text-[#60A5FA]',
  },
};

const TRUST_ICONS: Record<TrustPillar['id'], typeof Heart> = {
  community: Heart,
  pace: Search,
  privacy: Shield,
  respect: Handshake,
};

const FOOTER_LINKS: { href: string; label: string }[] = [
  { href: './terms-and-conditions/', label: 'Terms and Conditions' },
  { href: './privacy-policy/', label: 'Privacy Policy' },
  { href: './community-guidelines/', label: 'Community Guidelines' },
  { href: './delete-account/', label: 'Delete Account' },
  { href: './child-safety-policy/', label: 'Child Safety Policy' },
  { href: './contact/', label: 'Contact' },
];

export default function App() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [selectedCardId, setSelectedCardId] =
    useState<ExperienceCard['id']>('smart-matching');

  const activeCard =
    EXPERIENCE_CARDS.find((card) => card.id === selectedCardId) ??
    EXPERIENCE_CARDS[0];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#050811] text-[#F8FAFC]">
      <main className="flex-1">
        {/* 1. Hero Section — enlarged to fill one clean single opening page */}
        <section className="relative overflow-hidden min-h-[100svh] flex flex-col items-center justify-center py-7 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.18),transparent_68%)]"
          />

          <div className="relative w-full max-w-[1160px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
              {/* Branchless CHIMPOO Blue Bird lifted cleanly above sparkling glowing CHIMPOO wordmark */}
              <ChimpooBirdIllustration className="w-full max-w-[320px] sm:max-w-[400px]" />

              <p className="mt-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#818CF8]">
                DISCOVER GUYS NEARBY
              </p>

              <p className="mt-4 sm:mt-5 text-sm sm:text-base font-medium text-[#38BDF8]">
                A community to be yourself
              </p>

              <h1 className="mt-2.5 font-display text-[clamp(2.5rem,5.8vw,4.35rem)] leading-[1.06] font-bold tracking-tight text-white [text-wrap:balance]">
                Real moments.
                <br />
                Real{' '}
                <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                  connections.
                </span>
              </h1>

              <p className="mt-3.5 text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-[44ch]">
                Meet new people, start conversations and discover connections in a welcoming space made for the community.
              </p>

              <div className="mt-6 flex flex-col items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setDownloadOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 min-h-[54px] text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-[#0284C7] via-[#1D4ED8] to-[#1E40AF] hover:brightness-110 active:scale-[0.99] rounded-full shadow-[0_12px_34px_rgba(14,165,233,0.32)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050811]"
                >
                  <PlayTriangleIcon className="w-4 h-4 shrink-0" />
                  <span>Get CHIMPOO</span>
                </button>

                <p className="text-xs sm:text-sm text-[#64748B]">
                  Your space. Your choice. Your connections.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Column Trust Strip starting the next page right below the divider line */}
        <section
          aria-label="Community pillars"
          className="border-t border-[#1E293B] bg-[#050811] py-7 sm:py-8"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = TRUST_ICONS[pillar.id];
              return (
                <div
                  key={pillar.id}
                  className="flex items-center justify-center gap-2.5 text-sm font-medium text-[#CBD5E1]"
                >
                  <Icon
                    className="w-4 h-4 text-[#38BDF8] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">{pillar.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. The Chimpoo Experience */}
        <section
          id="experience"
          className="py-16 sm:py-24 border-t border-[#1E293B] bg-[#060B16]"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-6 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <p className="text-sm font-medium text-[#38BDF8]">
                The Chimpoo Experience
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
                A better way to{' '}
                <span className="text-[#38BDF8]">connect.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#94A3B8]">
                Explore. Connect. Share. Be yourself.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {EXPERIENCE_CARDS.map((card) => {
                const { Icon, container, iconColor } = EXPERIENCE_ICON_STYLES[card.id];
                const isSelected = selectedCardId === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedCardId(card.id)}
                    aria-pressed={isSelected}
                    className={`group text-left p-6 sm:p-7 rounded-2xl border transition-all duration-150 flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      isSelected
                        ? 'bg-[#0C172B] border-[#38BDF8]/55 shadow-[0_10px_30px_rgba(14,165,233,0.14)]'
                        : 'bg-[#091020] border-[#1E293B] hover:border-[#38BDF8]/35'
                    }`}
                  >
                    <div className="space-y-4">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br border flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-transform duration-150 group-hover:scale-[1.04] ${container}`}
                      >
                        <Icon
                          className={`w-5 h-5 ${iconColor}`}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {card.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Detail Callout for the Selected Feature */}
            <div className="p-6 sm:p-7 rounded-2xl border border-[#1E293B] bg-[#091020] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-xs font-medium text-[#38BDF8]">
                  {activeCard.title}
                </div>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {activeCard.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDownloadOpen(true)}
                className="px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#0F1E38] hover:bg-[#162B4D] border border-[#38BDF8]/30 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                Explore in the App
              </button>
            </div>
          </div>
        </section>

        {/* 3. Privacy & Respect Section */}
        <section
          id="privacy"
          className="py-16 sm:py-24 border-t border-[#1E293B] bg-[#050811]"
        >
          <div className="max-w-[960px] mx-auto px-5 sm:px-6">
            <div className="rounded-3xl border border-[#38BDF8]/20 bg-gradient-to-br from-[#0B1C38] via-[#091326] to-[#070D1A] p-7 sm:p-12 shadow-[0_20px_60px_rgba(2,132,199,0.12)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8]">
                    <Shield className="w-4 h-4" aria-hidden="true" />
                    <span>Privacy &amp; Respect</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                    Your comfort.
                    <br />
                    Your <span className="text-[#38BDF8]">choice.</span>
                  </h2>
                  <p className="text-base text-[#CBD5E1] leading-relaxed">
                    Good connections begin with trust. Take control of your profile and the information you choose to share.
                  </p>
                </div>

                <ul className="lg:col-span-6 space-y-4 pt-1">
                  {PRIVACY_CHECKLIST.map((item) => (
                    <li
                      key={item.text}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#E2E8F0] leading-relaxed"
                    >
                      <Check
                        className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      {item.href ? (
                        <span>
                          Read our{' '}
                          <a
                            href="./community-guidelines/"
                            className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/70 hover:text-white transition-colors"
                          >
                            community guidelines
                          </a>
                          ,{' '}
                          <a
                            href="./privacy-policy/"
                            className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/70 hover:text-white transition-colors"
                          >
                            privacy policy
                          </a>
                          , and{' '}
                          <a
                            href="./child-safety-policy/"
                            className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/70 hover:text-white transition-colors"
                          >
                            child safety policy
                          </a>
                          .
                        </span>
                      ) : (
                        <span>{item.text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Final Call to Action */}
        <section className="py-16 sm:py-24 border-t border-[#1E293B] bg-[#060B16]">
          <div className="max-w-[780px] mx-auto px-5 sm:px-6 text-center space-y-6">
            <p className="text-sm font-medium text-[#38BDF8]">
              Your next connection starts here
            </p>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Be yourself.
              <br />
              Meet{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                your people.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-md mx-auto">
              Step into CHIMPOO and discover a space for connections.
            </p>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => setDownloadOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 min-h-[52px] text-base font-semibold text-white bg-gradient-to-r from-[#0284C7] via-[#1D4ED8] to-[#1E40AF] hover:brightness-110 active:scale-[0.99] rounded-full shadow-[0_12px_34px_rgba(14,165,233,0.32)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B16]"
              >
                <PlayTriangleIcon className="w-4 h-4 shrink-0" />
                <span>Download on Google Play</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer with Dedicated URL Links */}
      <footer className="border-t border-[#1E293B] bg-[#050811] py-12">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 flex flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <a
              href="./"
              aria-label="CHIMPOO Home"
              className="inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
            >
              <ChimpooFooterLockup />
            </a>
            <p className="text-sm text-[#94A3B8]">
              Real moments. Real connections.
            </p>
          </div>

          <nav
            aria-label="Legal and safety policies"
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-[#94A3B8]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="underline underline-offset-4 decoration-[#38BDF8]/50 hover:text-white hover:decoration-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-[#64748B]">
            © 2026 CHIMPOO. 18+ Only.
          </p>
        </div>
      </footer>

      <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
      />
    </div>
  );
}
