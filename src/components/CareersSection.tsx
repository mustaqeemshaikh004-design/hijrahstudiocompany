import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { Reveal, STUDIO_EASE } from './MotionPrimitives';

const ROLES = [
  'Teach & Academy Support Team (Lead / Specialist)',
  'Classical Islamic Studies Instructor / Scholar',
  'Student Mentor & Cohort Moderator',
  'Curriculum Architect & Content Coordinator',
  'Technical & Live Platform Support Specialist',
  'Platform Contributor / Web Architecture Engineer',
];

const DISCIPLINES = [
  'Classical Arabic / Nahw & Sarf',
  "Tajweed & Qira'at (Qur'anic Recitation)",
  'Usul al-Fiqh & Fiqh Jurisprudence',
  'Hadith Sciences & Terminology (Mustalah)',
  'Seerah & Islamic Intellectual History',
  'Cohort Student Support & Sanad Moderation',
  'Digital Platforms, Tools & Web Infrastructure',
];

const AVAILABILITY_OPTIONS = [
  'UTC / GMT (Europe & Africa) · 5-10 hrs/week',
  'UTC / GMT (Europe & Africa) · 10-20 hrs/week',
  'UTC+3 / Makkah Time (Gulf & Middle East) · 5-10 hrs/week',
  'UTC+3 / Makkah Time (Gulf & Middle East) · 10-20 hrs/week',
  'EST / PST (Americas) · 5-10 hrs/week',
  'EST / PST (Americas) · 10-20 hrs/week',
  'UTC+5 to +8 (Asia & Oceania) · 5-10 hrs/week',
  'Global Remote · Full-time Fellow (35+ hrs/week)',
];

export function CareersSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState(ROLES[0]);
  const [discipline, setDiscipline] = useState(DISCIPLINES[0]);
  const [availability, setAvailability] = useState(AVAILABILITY_OPTIONS[0]);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [qualifications, setQualifications] = useState('');
  const [statement, setStatement] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }

    try {
      new URL(portfolioUrl.trim());
    } catch {
      setFormError('Please enter a valid Portfolio, CV, or Research URL starting with https://');
      return;
    }

    setSubmittedName(fullName.trim() || 'Applicant');
    setFullName('');
    setEmail('');
    setPortfolioUrl('');
    setQualifications('');
    setStatement('');
  };

  return (
    <section
      id="about"
      className="w-full bg-surface-container-lowest/95 border-t border-outline-variant/60 py-20 md:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Narrative Column */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase text-secondary tracking-widest block mb-2">
                03. Careers &amp; Fellowships
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-on-surface tracking-tight leading-tight mb-4">
                Grow Our Team — Build the Digital Future of the Ummah
              </h2>
              <p className="text-base sm:text-lg text-on-surface-variant font-normal leading-relaxed mb-8">
                We are seeking purposeful software architects, Islamic scholars, designers, and
                educators to expand our independent platforms.
              </p>

              <div className="flex flex-col gap-4 border-t border-outline-variant/50 pt-6 mb-8">
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-secondary text-lg mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <div>
                    <span className="text-sm font-medium text-on-surface block">
                      Sovereign Waqf Backed
                    </span>
                    <span className="text-sm text-on-surface-variant">
                      No venture-extractive pressure; built for generational longevity and
                      genuine scholarship.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-secondary text-lg mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    public
                  </span>
                  <div>
                    <span className="text-sm font-medium text-on-surface block">
                      Remote Global Collective
                    </span>
                    <span className="text-sm text-on-surface-variant">
                      Collaborate across the UK, Gulf, North America, Southeast Asia, and beyond.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/60">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase block mb-1">
                Open Inquiries
              </span>
              <a
                href="mailto:fellowships@hijrahlabs.com"
                className="text-sm text-on-surface font-mono hover:text-secondary transition-colors"
              >
                fellowships@hijrahlabs.com
              </a>
            </div>
          </Reveal>

          {/* Right Application Form Column */}
          <Reveal
            delay={0.1}
            className="lg:col-span-7 bg-surface-container-low/80 p-6 sm:p-10 rounded-2xl border border-outline-variant/70 shadow-sm"
          >
            <div className="border-b border-outline-variant/50 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] uppercase font-semibold tracking-wider text-secondary block mb-1">
                  Teach &amp; Academy Support Team Application
                </span>
                <h3 className="font-display text-2xl text-on-surface tracking-tight">
                  Teach &amp; Academy Support (and Platform Contributors)
                </h3>
              </div>
              <span className="font-mono text-[11px] text-secondary uppercase self-start sm:self-auto whitespace-nowrap">
                Rolling Admissions
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="app-full-name"
                    className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="app-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ustadha Maryam Al-Khatib"
                    required
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/70 rounded-xl text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary shadow-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="app-email"
                    className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="instructor@domain.com"
                    required
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/70 rounded-xl text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary shadow-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="app-role"
                    className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                  >
                    Role of Interest *
                  </label>
                  <select
                    id="app-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/70 rounded-xl text-sm text-on-surface focus:outline-none focus:border-primary shadow-sm"
                  >
                    {ROLES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="app-discipline"
                    className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                  >
                    Subject Expertise / Teaching Discipline *
                  </label>
                  <select
                    id="app-discipline"
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/70 rounded-xl text-sm text-on-surface focus:outline-none focus:border-primary shadow-sm"
                  >
                    {DISCIPLINES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="app-availability"
                    className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                  >
                    Timezone &amp; Weekly Availability *
                  </label>
                  <select
                    id="app-availability"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/70 rounded-xl text-sm text-on-surface focus:outline-none focus:border-primary shadow-sm"
                  >
                    {AVAILABILITY_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="app-portfolio"
                    className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                  >
                    Portfolio, CV, or Research Link *
                  </label>
                  <input
                    id="app-portfolio"
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/... or drive link"
                    required
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/70 rounded-xl text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="app-qualifications"
                  className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                >
                  Teaching Experience &amp; Qualifications / Ijazah or Sanad (Optional)
                </label>
                <input
                  id="app-qualifications"
                  type="text"
                  value={qualifications}
                  onChange={(e) => setQualifications(e.target.value)}
                  placeholder="Institutions taught at, formal training, degree, or verified sanad / ijazah details..."
                  className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/70 rounded-xl text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary shadow-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="app-statement"
                  className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                >
                  Statement of Purpose &amp; Educational Philosophy *
                </label>
                <textarea
                  id="app-statement"
                  rows={4}
                  value={statement}
                  onChange={(e) => setStatement(e.target.value)}
                  placeholder="Share your pedagogical approach, background in classical or modern instruction, and why you wish to teach or support students at Deen Hijrah Academia & Hijrah Studio platforms..."
                  required
                  className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/70 rounded-xl text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary shadow-sm"
                />
              </div>

              {/* Contributor Access Privilege Notice */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surface-container-low border border-tertiary-fixed-dim/70 text-on-surface">
                <span
                  className="material-symbols-outlined text-secondary text-lg shrink-0"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <p className="font-mono text-[11px] text-on-surface-variant leading-snug">
                  Selected Teach &amp; Academy Support members collaborate directly with Founding
                  Director Mustaqeem Shaikh on Deen Hijrah Academia cohorts and curriculum.
                </p>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-error-container text-on-error-container text-xs font-medium"
                >
                  {formError}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <span className="font-mono text-[11px] text-on-surface-variant">
                  We review every submission carefully within 48 hours.
                </span>
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15, ease: STUDIO_EASE }}
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-on-primary rounded-full text-sm font-medium hover:bg-secondary transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>Submit Academy Application →</span>
                </motion.button>
              </div>

              <AnimatePresence>
                {submittedName && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: STUDIO_EASE }}
                    className="p-4 rounded-xl bg-secondary-container text-on-secondary-container font-mono text-xs"
                  >
                    ✓ Application received for {submittedName}. Our venture directors and
                    curriculum leads will contact you shortly.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
