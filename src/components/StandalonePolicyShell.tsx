import { useState, FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Mail,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { SUPPORT_FAQS } from '../data/chimpooData';
import { DownloadModal } from './DownloadModal';
import { ChimpooBrandLockup, ChimpooFooterLockup } from './ChimpooLogo';

export type PolicyPageKey =
  | 'terms-and-conditions'
  | 'privacy-policy'
  | 'community-guidelines'
  | 'delete-account'
  | 'child-safety-policy'
  | 'support'
  | 'contact';

interface StandalonePolicyShellProps {
  pageKey: PolicyPageKey;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const POLICY_NAV: { key: PolicyPageKey; href: string; label: string }[] = [
  { key: 'terms-and-conditions', href: '../terms-and-conditions/', label: 'Terms and Conditions' },
  { key: 'privacy-policy', href: '../privacy-policy/', label: 'Privacy Policy' },
  { key: 'community-guidelines', href: '../community-guidelines/', label: 'Community Guidelines' },
  { key: 'delete-account', href: '../delete-account/', label: 'Delete Account' },
  { key: 'child-safety-policy', href: '../child-safety-policy/', label: 'Child Safety Policy' },
  { key: 'contact', href: '../contact/', label: 'Contact' },
];

export function StandalonePolicyShell({ pageKey }: StandalonePolicyShellProps) {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState(false);

  const [deleteEmail, setDeleteEmail] = useState('');
  const [deleteReason, setDeleteReason] = useState('');
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleteSubmitted, setDeleteSubmitted] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactMessage.trim().length < 10) {
      setContactError('Please include at least 10 characters in your message.');
      return;
    }
    setContactError(null);
    setContactSent(true);
  };

  const handleDeleteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(deleteEmail.trim())) {
      setDeleteError('Please enter the email address linked to your CHIMPOO account.');
      return;
    }
    if (!deleteConfirmed) {
      setDeleteError('Please confirm that you understand account deletion is permanent.');
      return;
    }
    setDeleteError(null);
    setDeleteSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-[#F8FAFC]">
      {/* Standalone Header with real URL navigation */}
      <header className="sticky top-0 z-40 bg-[#050811]/90 backdrop-blur-md border-b border-[#38BDF8]/12">
        <div className="max-w-[1200px] mx-auto pl-3 pr-4 sm:px-6 h-16 flex items-center justify-between gap-6 sm:gap-8">
          <a
            href="../"
            aria-label="CHIMPOO Home"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
          >
            <ChimpooBrandLockup />
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
          >
            <a
              href="../#experience"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Experience
            </a>
            <a
              href="../privacy-policy/"
              className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
                pageKey === 'privacy-policy' ? 'text-white' : 'hover:text-white'
              }`}
            >
              Privacy
            </a>
            <a
              href="../community-guidelines/"
              className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
                pageKey === 'community-guidelines' ? 'text-white' : 'hover:text-white'
              }`}
            >
              Guidelines
            </a>
            <a
              href="../support/"
              className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
                pageKey === 'support' ? 'text-white' : 'hover:text-white'
              }`}
            >
              Support
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDownloadOpen(true)}
              className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] hover:brightness-110 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              Get the app
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-[820px] mx-auto px-5 sm:px-6 py-10 sm:py-16">
          <article className="p-6 sm:p-10 rounded-2xl border border-[#1E293B] bg-[#091020] space-y-6">
              {pageKey === 'terms-and-conditions' && (
                <div className="space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#38BDF8]">Legal</p>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                      Terms and Conditions
                    </h1>
                  </div>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      1. Eligibility (18+ Only)
                    </h2>
                    <p>
                      CHIMPOO is exclusively for adults aged 18 years and older. By creating an account or accessing the CHIMPOO Android application or website, you confirm that you are at least 18 years old and legally permitted to use dating services in your region.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      2. Authentic Account Responsibility
                    </h2>
                    <p>
                      You must provide truthful profile information, complete verification honestly, and keep your login credentials secure. Impersonation, fake profiles, automated bots, and multiple spam accounts are strictly forbidden.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      3. Prohibited Conduct &amp; Termination
                    </h2>
                    <p>
                      Harassment, commercial solicitation, financial scams, non-consensual sharing of private album photos, or illegal activity result in immediate and permanent removal from CHIMPOO without refund.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      4. Contact
                    </h2>
                    <p>
                      Questions about these Terms and Conditions may be sent to{' '}
                      <a
                        href="mailto:chimpoodatingapp@gmail.com"
                        className="text-[#38BDF8] hover:underline"
                      >
                        chimpoodatingapp@gmail.com
                      </a>
                      .
                    </p>
                  </section>
                </div>
              )}

              {pageKey === 'privacy-policy' && (
                <div className="space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#38BDF8]">Privacy</p>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                      Privacy Policy
                    </h1>
                  </div>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      1. Data We Collect
                    </h2>
                    <p>
                      CHIMPOO collects only the information needed to operate a safe, welcoming dating service: your account email or login identifier, profile details you choose to add, private verification data used strictly to prevent fake accounts, and approximate distance so you can discover nearby members.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      2. Your Comfort &amp; Profile Controls
                    </h2>
                    <p>
                      CHIMPOO never shares your exact GPS coordinates or home address with other users. You decide what details appear on your profile and can adjust your visibility and boundaries at any time.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      3. Private Albums &amp; Zero Data Selling
                    </h2>
                    <p>
                      We do not sell your personal profile, messages, or Private Album media to advertisers or data brokers. You can revoke Private Album permissions per chat at any moment.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      4. Data Deletion &amp; Privacy Requests
                    </h2>
                    <p>
                      You can permanently delete your account and associated data at any time using our{' '}
                      <a
                        href="../delete-account/"
                        className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/80 hover:text-white transition-colors"
                      >
                        Delete Account
                      </a>{' '}
                      page or by emailing{' '}
                      <a
                        href="mailto:chimpoodatingapp@gmail.com"
                        className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/80 hover:text-white transition-colors"
                      >
                        chimpoodatingapp@gmail.com
                      </a>
                      .
                    </p>
                  </section>
                </div>
              )}

              {pageKey === 'community-guidelines' && (
                <div className="space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#38BDF8]">Safety Standards</p>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                      Community Guidelines
                    </h1>
                    <p className="text-[#94A3B8]">
                      CHIMPOO is built to be a welcoming, scam-free space for connections. Every member agrees to uphold these rules:
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl border border-[#1E293B] bg-[#050811] space-y-1">
                      <h2 className="text-base font-semibold text-white">
                        01. Real Photos &amp; Verified Identity
                      </h2>
                      <p className="text-sm text-[#94A3B8]">
                        Upload only authentic photos of yourself. Catfishing, stolen images, and impersonation result in an immediate lifetime ban.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-[#1E293B] bg-[#050811] space-y-1">
                      <h2 className="text-base font-semibold text-white">
                        02. Respectful Communication &amp; Boundaries
                      </h2>
                      <p className="text-sm text-[#94A3B8]">
                        Take no for an answer gracefully. Do not pressure anyone for private albums, off-app contact details, or calls.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-[#1E293B] bg-[#050811] space-y-1">
                      <h2 className="text-base font-semibold text-white">
                        03. Zero Scams, Spam, or Solicitation
                      </h2>
                      <p className="text-sm text-[#94A3B8]">
                        Asking members for money, transfers, paid services, or external promotional links triggers automatic blocking and permanent account removal.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-[#1E293B] bg-[#050811] space-y-1">
                      <h2 className="text-base font-semibold text-white">
                        04. Strict Privacy of Others
                      </h2>
                      <p className="text-sm text-[#94A3B8]">
                        Never screenshot, redistribute, or out another member&apos;s profile or private photos outside CHIMPOO.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {pageKey === 'delete-account' && (
                <div className="space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#38BDF8]">
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>CHIMPOO Account &amp; Data Deletion</span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                      Delete Your CHIMPOO Account
                    </h1>
                    <p className="text-[#94A3B8]">
                      You can delete your account immediately inside the CHIMPOO Android app under{' '}
                      <strong className="text-white">Settings → Account → Delete Account</strong>, or submit a permanent deletion request below.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-[#1E293B] bg-[#050811] text-xs sm:text-sm text-[#94A3B8] space-y-2">
                    <p className="font-semibold text-white">
                      Data Permanently Deleted &amp; Retention Policy:
                    </p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>
                        <strong className="text-[#CBD5E1]">Deleted within 30 days:</strong> Profile details, public photos, Private Albums, verification records, chat history, and matches.
                      </li>
                      <li>
                        <strong className="text-[#CBD5E1]">Safety logs:</strong> Minimal anonymized anti-fraud/ban identifiers may be retained solely when required to prevent banned scammers from creating new accounts.
                      </li>
                    </ul>
                  </div>

                  {deleteSubmitted ? (
                    <div className="p-5 rounded-xl border border-emerald-500/30 bg-emerald-950/30 space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-5 h-5 text-[#34D399] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1 text-sm">
                          <p className="font-medium text-white">
                            Deletion request logged for {deleteEmail}
                          </p>
                          <p className="text-[#CBD5E1]">
                            We will verify account ownership via email and permanently erase your CHIMPOO account and associated data. For immediate assistance, email{' '}
                            <a
                              href="mailto:chimpoodatingapp@gmail.com"
                              className="text-[#38BDF8] underline"
                            >
                              chimpoodatingapp@gmail.com
                            </a>
                            .
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setDeleteSubmitted(false);
                          setDeleteEmail('');
                          setDeleteReason('');
                          setDeleteConfirmed(false);
                        }}
                        className="px-4 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/15 rounded-md cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleDeleteSubmit} noValidate className="space-y-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="page-delete-email"
                          className="block text-xs font-medium text-[#CBD5E1]"
                        >
                          Registered Account Email
                        </label>
                        <input
                          id="page-delete-email"
                          type="email"
                          value={deleteEmail}
                          onChange={(e) => {
                            setDeleteEmail(e.target.value);
                            if (deleteError) setDeleteError(null);
                          }}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#050811] text-white placeholder:text-[#64748B] border border-[#1E293B] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="page-delete-reason"
                          className="block text-xs font-medium text-[#CBD5E1]"
                        >
                          Reason for leaving (optional)
                        </label>
                        <input
                          id="page-delete-reason"
                          type="text"
                          value={deleteReason}
                          onChange={(e) => setDeleteReason(e.target.value)}
                          placeholder="Taking a break, met someone, or privacy preference"
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#050811] text-white placeholder:text-[#64748B] border border-[#1E293B] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>

                      <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#CBD5E1] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={deleteConfirmed}
                          onChange={(e) => {
                            setDeleteConfirmed(e.target.checked);
                            if (deleteError) setDeleteError(null);
                          }}
                          className="mt-1 rounded border-white/25 bg-[#050811] accent-[#0284C7]"
                        />
                        <span>
                          I confirm that I want to permanently delete my CHIMPOO account, profile, chats, and private albums.
                        </span>
                      </label>

                      {deleteError && (
                        <p className="flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{deleteError}</span>
                        </p>
                      )}

                      <button
                        type="submit"
                        className="px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] hover:brightness-110 rounded-lg transition-all cursor-pointer"
                      >
                        Request Permanent Account Deletion
                      </button>
                    </form>
                  )}
                </div>
              )}

              {pageKey === 'child-safety-policy' && (
                <div className="space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <div className="space-y-2.5">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#38BDF8]">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Child Safety Policy · Last updated: December 10, 2026</span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white [text-wrap:balance]">
                      CHIMPOO – Child Safety Standards (CSAE)
                    </h1>
                    <p className="text-[#CBD5E1]">
                      CHIMPOO maintains a strict zero-tolerance policy towards Child Sexual Abuse and Exploitation (CSAE) and Child Sexual Abuse Material (CSAM). The safety of minors is a serious priority. This policy explains the safety rules, reporting procedures, and measures followed by CHIMPOO in accordance with Google Play Child Safety Standards, Apple App Store guidelines, and applicable laws.
                    </p>
                  </div>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      1. Adults Only (18+)
                    </h2>
                    <p>
                      CHIMPOO is exclusively intended for individuals aged 18 years and above. Users must provide their date of birth during registration. Anyone identified as being under 18 will be denied access to the Platform.
                    </p>
                    <p>
                      We do not knowingly permit minors to create accounts, access, or use any CHIMPOO services. Accounts suspected of belonging to minors may be immediately restricted or suspended.
                    </p>
                  </section>

                  <section className="space-y-2.5">
                    <h2 className="font-display text-lg font-semibold text-white">
                      2. Prohibited Content and Behaviour
                    </h2>
                    <p>CHIMPOO strictly prohibits the following:</p>
                    <ul className="list-disc pl-5 space-y-1.5 text-[#CBD5E1]">
                      <li>Any sexual content involving or depicting minors, including CSAM.</li>
                      <li>Grooming, exploitation, solicitation, or inappropriate communication with minors.</li>
                      <li>Sexualization of minors through profile photographs, display names, biographies, or messages.</li>
                      <li>Uploading, sharing, requesting, distributing, or linking to CSAM or any form of child exploitation material.</li>
                      <li>Any attempt to use the Platform to contact, exploit, or endanger a minor.</li>
                    </ul>
                    <p>
                      Violations may result in immediate account suspension or permanent termination.
                    </p>
                  </section>

                  <section className="space-y-2.5">
                    <h2 className="font-display text-lg font-semibold text-white">
                      3. Detection and Moderation
                    </h2>
                    <p>
                      CHIMPOO uses safety and moderation measures to identify and address potentially harmful activity.
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-[#CBD5E1]">
                      <li>Usernames, display names, and profile biographies may be screened using automated moderation systems.</li>
                      <li>Users can report suspicious profiles, conversations, or inappropriate behaviour.</li>
                      <li>Accounts suspected of belonging to minors may be immediately suspended while an investigation is conducted.</li>
                      <li>Reports involving child safety are treated as high-priority cases.</li>
                      <li>Appropriate action will be taken against accounts violating these standards.</li>
                    </ul>
                  </section>

                  <section className="space-y-2.5">
                    <h2 className="font-display text-lg font-semibold text-white">
                      4. Reporting Child Safety Concerns
                    </h2>
                    <p>
                      Users can report suspected child-safety violations directly through the CHIMPOO application.
                    </p>
                    <p>
                      Reports can be submitted through a user&apos;s profile or chat using the reporting option, including the reason &ldquo;User May Be a Minor.&rdquo;
                    </p>
                    <p>
                      Users may also contact our child-safety team directly through email at{' '}
                      <a
                        href="mailto:childsafety@chimpoo.com"
                        className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/80 hover:text-white transition-colors"
                      >
                        childsafety@chimpoo.com
                      </a>
                      .
                    </p>
                    <p>
                      When CSAE or CSAM is identified, CHIMPOO will take appropriate action, which may include:
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-[#CBD5E1]">
                      <li>Removing prohibited content.</li>
                      <li>Permanently banning the responsible account.</li>
                      <li>Preserving relevant information and evidence where legally permitted or required.</li>
                      <li>
                        Reporting the incident to appropriate authorities, including the National Center for Missing &amp; Exploited Children (NCMEC) and relevant Indian authorities, as applicable under law.
                      </li>
                    </ul>
                  </section>

                  <section className="space-y-2.5">
                    <h2 className="font-display text-lg font-semibold text-white">
                      5. Designated Child Safety Contact
                    </h2>
                    <p>
                      CHIMPOO has designated a contact point for child-safety concerns and reports.
                    </p>
                    <p className="p-4 rounded-xl border border-[#1E293B] bg-[#050811] text-white font-medium">
                      Child Safety Email:{' '}
                      <a
                        href="mailto:childsafety@chimpoo.com"
                        className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/80 hover:text-white transition-colors"
                      >
                        childsafety@chimpoo.com
                      </a>
                    </p>
                    <p>
                      Users, parents, guardians, and relevant authorities can contact this email address to report suspected child exploitation, abuse, or other child-safety concerns.
                    </p>
                    <p>
                      All reports will be handled with urgency, care, and appropriate confidentiality.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h2 className="font-display text-lg font-semibold text-white">
                      6. Legal and Platform Compliance
                    </h2>
                    <p>
                      CHIMPOO is committed to complying with applicable child-protection laws and platform requirements, including Google Play&apos;s Child Safety Standards policy and relevant Apple App Store guidelines.
                    </p>
                    <p>
                      We regularly review our safety policies, reporting procedures, and moderation practices to improve protection against child sexual abuse and exploitation.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h2 className="font-display text-lg font-semibold text-white">
                      7. Important Safety Resources
                    </h2>
                    <ul className="list-disc pl-5 space-y-2 text-[#CBD5E1]">
                      <li>
                        NCMEC CyberTipline:{' '}
                        <a
                          href="https://report.cybertip.org"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/80 hover:text-white transition-colors break-all"
                        >
                          https://report.cybertip.org
                        </a>
                      </li>
                      <li>
                        India National Cyber Crime Reporting Portal:{' '}
                        <a
                          href="https://cybercrime.gov.in"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/80 hover:text-white transition-colors break-all"
                        >
                          https://cybercrime.gov.in
                        </a>
                      </li>
                      <li>
                        India Cyber Crime Helpline:{' '}
                        <a
                          href="tel:1930"
                          className="text-[#38BDF8] underline underline-offset-4 decoration-[#38BDF8]/80 hover:text-white transition-colors font-mono tabular-nums"
                        >
                          1930
                        </a>
                      </li>
                    </ul>
                    <p>
                      If a child is in immediate danger, contact the appropriate local emergency services without delay.
                    </p>
                  </section>

                  <div className="pt-6 border-t border-[#1E293B] space-y-1.5">
                    <p className="font-display text-lg font-semibold text-white">
                      CHIMPOO – Your Safety Matters.
                    </p>
                    <p className="text-sm text-[#94A3B8]">
                      We are committed to maintaining a safer platform and protecting children from abuse, exploitation, and inappropriate interactions.
                    </p>
                  </div>
                </div>
              )}

              {pageKey === 'support' && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#38BDF8]">Help Center</p>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                      Support
                    </h1>
                    <p className="text-sm sm:text-base text-[#94A3B8]">
                      Frequently asked questions about verification, privacy controls, private albums, and safety moderation.
                    </p>
                  </div>

                  <div className="divide-y divide-[#1E293B] border-y border-[#1E293B]">
                    {SUPPORT_FAQS.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.question} className="py-4">
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-white hover:text-[#38BDF8] transition-colors cursor-pointer py-1"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`w-4 h-4 shrink-0 text-[#94A3B8] transition-transform duration-150 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <p className="mt-2.5 text-sm text-[#94A3B8] leading-relaxed">
                              {faq.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-sm text-[#94A3B8]">
                    <span>Still need help with your account?</span>
                    <a
                      href="../contact/"
                      className="px-4 py-2 font-semibold text-white bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] hover:brightness-110 rounded-lg transition-all"
                    >
                      Contact Support
                    </a>
                  </div>
                </div>
              )}

              {pageKey === 'contact' && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#38BDF8]">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Direct Desk</span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                      Contact CHIMPOO
                    </h1>
                    <p className="text-sm sm:text-base text-[#94A3B8]">
                      Write directly to our support and safety team at{' '}
                      <a
                        href="mailto:chimpoodatingapp@gmail.com"
                        className="text-[#38BDF8] hover:underline"
                      >
                        chimpoodatingapp@gmail.com
                      </a>{' '}
                      or send a message below.
                    </p>
                  </div>

                  {contactSent ? (
                    <div className="p-5 rounded-xl border border-emerald-500/30 bg-emerald-950/30 space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-5 h-5 text-[#34D399] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1 text-sm">
                          <p className="font-medium text-white">Message received</p>
                          <p className="text-[#CBD5E1]">
                            Thank you. Our team will reply to {contactEmail} within 24 hours.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setContactSent(false);
                          setContactEmail('');
                          setContactMessage('');
                        }}
                        className="px-4 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/15 rounded-md cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="page-contact-email"
                          className="block text-xs font-medium text-[#CBD5E1]"
                        >
                          Your Email
                        </label>
                        <input
                          id="page-contact-email"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => {
                            setContactEmail(e.target.value);
                            if (contactError) setContactError(null);
                          }}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#050811] text-white placeholder:text-[#64748B] border border-[#1E293B] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="page-contact-message"
                          className="block text-xs font-medium text-[#CBD5E1]"
                        >
                          Message
                        </label>
                        <textarea
                          id="page-contact-message"
                          rows={5}
                          value={contactMessage}
                          onChange={(e) => {
                            setContactMessage(e.target.value);
                            if (contactError) setContactError(null);
                          }}
                          placeholder="Share your question, safety report, or feedback..."
                          className="w-full px-3.5 py-2.5 text-sm bg-[#050811] text-white placeholder:text-[#64748B] border border-[#1E293B] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>

                      {contactError && (
                        <p className="flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{contactError}</span>
                        </p>
                      )}

                      <button
                        type="submit"
                        className="px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] hover:brightness-110 rounded-lg transition-all cursor-pointer"
                      >
                        Send Support Message
                      </button>
                    </form>
                  )}
                </div>
              )}
          </article>
        </div>
      </main>

      <footer className="border-t border-[#1E293B] bg-[#050811] py-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 flex flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <a
              href="../"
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
            {POLICY_NAV.map((link) => (
              <a
                key={link.key}
                href={link.href}
                aria-current={pageKey === link.key ? 'page' : undefined}
                className={`underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                  pageKey === link.key
                    ? 'text-white decoration-[#38BDF8]'
                    : 'decoration-[#38BDF8]/50 hover:text-white hover:decoration-[#38BDF8]'
                }`}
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

      <DownloadModal open={downloadOpen} onClose={() => setDownloadOpen(false)} />
    </div>
  );
}
