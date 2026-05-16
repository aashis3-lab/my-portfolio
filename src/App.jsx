import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github, Linkedin, Mail,
  ExternalLink, Download, FileText, ArrowRight,
} from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

/* ─── Scroll-triggered section ───────────────────────────────────── */
function Section({ children, className = '' }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease }}
      className={`mb-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}

/* ─── Section label + thin rule ──────────────────────────────────── */
function SectionHead({ children }) {
  return (
    <div className="mb-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">
        {children}
      </p>
      <hr className="border-slate-100" />
    </div>
  );
}

/* ─── Bio helpers ─────────────────────────────────────────────────── */

/* Italic serif in muted gray — "Whether it's", "or" */
function S({ children }) {
  return (
    <em className="font-serif text-slate-500" style={{ fontStyle: 'italic' }}>
      {children}
    </em>
  );
}

/* Subtle underlined link-style span */
function U({ children }) {
  return (
    <span className="text-slate-700 underline decoration-slate-300 underline-offset-2">
      {children}
    </span>
  );
}

/* ─── Experience entry ────────────────────────────────────────────── */
function ExpEntry({ role, org, date, desc, href }) {
  return (
    <div className="mb-12 last:mb-0">
      <div className="flex items-start justify-between gap-4 mb-0.5">
        <div>
          <h3 className="text-base font-semibold text-slate-900 leading-snug">{org}</h3>
          <p className="text-[13px] text-slate-500 mt-0.5">{role}</p>
        </div>
        <span className="text-sm text-slate-400 whitespace-nowrap flex-shrink-0 pt-0.5">{date}</span>
      </div>
      <p className="text-[15px] text-slate-600 leading-relaxed mt-3">{desc}</p>
      <div className="flex justify-end mt-2">
        <a
          href={href ?? '#'}
          target="_blank"
          rel="noreferrer"
          title="View more"
          className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
        >
          <ExternalLink size={11} className="text-slate-400" strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}

/* ─── 2×2 project card ────────────────────────────────────────────── */
function ProjectCard({ title, desc, tags, href, award, previewLabel }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease }}
      className="flex flex-col"
    >
      {/* Preview placeholder */}
      <div
        className="w-full aspect-video rounded-xl bg-slate-50 mb-4 flex items-center justify-center overflow-hidden flex-shrink-0"
        style={{ boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)' }}
      >
        <span className="text-[9px] tracking-[0.3em] text-slate-300 uppercase select-none font-mono">
          {previewLabel ?? 'Preview'}
        </span>
      </div>

      {/* Title + external link */}
      <a
        href={href ?? '#'}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 group mb-1.5 w-fit"
      >
        <h3 className="text-base font-semibold text-slate-900 group-hover:text-slate-600 transition-colors leading-snug">
          {title}
        </h3>
        <ExternalLink
          size={12}
          className="text-slate-300 group-hover:text-accent transition-colors flex-shrink-0"
          strokeWidth={2}
        />
      </a>

      {award && (
        <p className="text-[10px] font-mono text-accent tracking-wide mb-1.5">↑ {award}</p>
      )}

      <p className="text-[15px] text-slate-600 leading-relaxed mb-3 flex-1">{desc}</p>

      {/* Dot-separated tags — italic, no badges */}
      <p className="text-xs italic text-slate-500 mb-3">{tags.join(' · ')}</p>

      {/* Link bubble */}
      <div className="flex justify-end">
        <a
          href={href ?? '#'}
          target="_blank"
          rel="noreferrer"
          title="View project"
          className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
        >
          <ExternalLink size={11} className="text-slate-400" strokeWidth={2} />
        </a>
      </div>
    </motion.div>
  );
}

/* ─── Form field ──────────────────────────────────────────────────── */
function Field({ label, type = 'text', value, onChange, required }) {
  const base =
    'w-full pt-2 pb-2.5 bg-transparent border-0 border-b border-slate-200 ' +
    'text-[14px] text-slate-900 ' +
    'focus:outline-none focus:border-slate-900 transition-colors duration-200 resize-none';
  return (
    <div>
      <label className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-slate-400 block mb-1">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={5} required={required} className={base} />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} required={required} className={base} />
      )}
    </div>
  );
}

/* ─── App ─────────────────────────────────────────────────────────── */
export default function App() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  function handleSubmit(e) {
    e.preventDefault();
    const { name, email, message } = form;
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:aashi.shah.102@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="max-w-2xl mx-auto px-6 sm:px-10">

        {/* ── Hero ─────────────────────────────────────────────── */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="pt-16 mb-24"
        >
          <p className="font-mono text-[11px] text-slate-400 tracking-widest mb-10 uppercase">
            Last updated · May 2025
          </p>

          {/* Headshot */}
          <div className="mb-6">
            <img
              src="/headshot.jpg"
              alt="Aashi Shah"
              className="w-20 h-20 rounded-full object-cover object-top ring-2 ring-slate-100"
            />
          </div>

          {/* Name — Caveat, orange-600 */}
          <h1 className="font-extrabold text-red-600 mb-5">
            Hey, I'm
          </h1>
          {/* Name — Caveat, orange-600 */}
          <h1 className="font-caveat text-3xl font-bold text-red-600 mb-5">
            Aashi Shah!
          </h1>

          {/* Bio — three typographic layers matching the Pranav format */}
          <div className="max-w-[520px] space-y-3">

            {/* Layer 1: main sentence with real brand logos */}
            <p className="text-xl text-slate-800 leading-relaxed">
              I'm a 19 y/o creator building{' '}
              <strong className="font-extrabold text-slate-950">
                innovative, accessible {' '}
                <img
                  src="/fusion-logo.png"
                  alt="Autodesk Fusion"
                  className="inline h-[1em] w-auto relative -top-px mx-0.5"
                  aria-hidden
                />
                products
              </strong>{' '}
              emphasizing{' '}
              <strong className="font-extrabold text-slate-950">
                personalization &
              </strong>
              {' '}
              <strong className="font-extrabold text-slate-950">
                <img
                  src="/raspberry-pi-logo.png"
                  alt="Raspberry Pi"
                  className="inline h-[1em] w-auto relative -top-px mr-0.5"
                  aria-hidden
                />
                high-fidelity 
              </strong>
               embedded tech{' '}
            </p>

            {/* Layer 2: serif italic connectors + underlined activities */}
            <p className="text-base text-slate-800 leading-relaxed">
              <S>Whether it's</S>{' '}
              <U>developing concept products</U>{' '}
              <S>or</S>{' '}
              <U>working on personal projects</U>,{' '}
              I prioritize functionality & meticulous design.
            </p>

            {/* Layer 3: UIUC — bold black */}
            <p className="text-base font-bold text-slate-950">
              I'm also currently studying Systems Engineering{' '}
              @ The University of Illinois (UIUC).
            </p>
          </div>
        </motion.header>

        {/* ── Experience ───────────────────────────────────────── */}
        <Section>
          <SectionHead>Current + Previous Work Experience</SectionHead>
          <ExpEntry
            org="Autodesk"
            role="Student Ambassador"
            date="Sep 2024 - Present"
            desc="Coach peers in Fusion 360 for 3D modeling, CAD, and generative design workflows. Facilitate campus workshops on parametric design and simulation."
            href="https://github.com/aashi43110"
          />
          <ExpEntry
            org="FIRST Robotics · Team 7503"
            role="Mechanical & Programming Lead"
            date="Sep 2022 - May 2024"
            desc="Led chassis design, arm mechanism fabrication, and sensor integration across two competitive seasons. Authored autonomous routines and robot control logic in Java."
            href="https://github.com/aashi43110"
          />
          <ExpEntry
            org="Abbott"
            role="Independent Study — ICE Simulation"
            date="Jan 2023 - May 2023"
            desc="Ran internal combustion engine simulations using computational modeling tools. Analyzed thermal and mechanical performance data across test configurations."
            href="https://github.com/aashi43110"
          />
          <ExpEntry
            org="BSB Design"
            role="Design Intern"
            date="Jun 2023 - Aug 2023"
            desc="Contributed to architectural and interior design deliverables for active client projects. Produced visual assets and client-facing presentation materials."
            href="https://github.com/aashi43110"
          />
        </Section>

        {/* ── Projects 2×2 ─────────────────────────────────────── */}
        <Section>
          <SectionHead>Projects</SectionHead>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ProjectCard
              title="Dozed — Smart Sleep App"
              desc="Embedded sleep-tracking system on Raspberry Pi. Custom sensors monitor sleep stages and surface insights through a companion app."
              tags={['Embedded Systems', 'Raspberry Pi', 'Python', 'IoT']}
              href="https://github.com/aashi43110"
            />
            <ProjectCard
              title="Beau — Insurance Assistant"
              desc="Full-stack AI assistant that uses OCR and LLMs to parse, summarize, and explain complex insurance policy documents in plain language."
              tags={['OCR', 'LLMs', 'React', 'Python']}
              href="https://github.com/aashi43110"
            />
            <ProjectCard
              title="PortaProfile"
              desc="Smart digital business card platform — tap, scan, and instantly share your professional profile. Elegant, friction-free networking."
              tags={['React', 'Node.js', 'NFC', 'Full-Stack']}
              href="https://github.com/aashi43110"
              award="2nd Place · IL Product Design Competition"
            />
            <ProjectCard
              title="Titanium Dioxide Nanomaterials"
              desc="Peer-reviewed research on TiO₂ nanoparticle synthesis — covering photocatalytic reactions, environmental remediation, and biomedical applications."
              tags={['Nanomaterials', 'Research', 'Chemistry']}
              href="https://curieux.us"
              previewLabel="Curieux Journal"
            />
          </div>
          <p className="mt-8 text-[15px] text-slate-500">
            And many more —{' '}
            <a
              href="https://github.com/aashi43110"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-slate-300 underline-offset-2 hover:text-slate-900 transition-colors"
            >
              check my GitHub for most of my work!
            </a>
          </p>
        </Section>

        {/* ── Design & Research Portfolio ──────────────────────── */}
        <Section>
          <SectionHead>Design &amp; Research Portfolio</SectionHead>
          <div className="w-full rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center text-center py-14 px-8 mb-5">
            <FileText size={36} className="text-slate-300 mb-4" strokeWidth={1} />
            <p className="text-[14px] font-semibold text-slate-500 mb-1">
              Full Research &amp; Design Portfolio
            </p>
            <p className="font-mono text-[10.5px] text-slate-400 tracking-wide">PDF coming soon</p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-[13px] font-medium text-slate-600 hover:border-slate-400 hover:text-slate-900 hover:opacity-80 transition-all duration-200"
          >
            <Download size={13} strokeWidth={2} />
            Download PDF
          </a>
        </Section>

        {/* ── Reach Out ────────────────────────────────────────── */}
        <Section>
          <SectionHead>Reach Out</SectionHead>

          <div className="mb-6">
            <p className="text-base font-semibold text-slate-900 mb-1">Reach Out!</p>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              I love having the opportunity to learn more about what others are doing — feel free
              to reach out for anything at the form below or{' '}
              <a
                href="https://cal.com/aashi-shah"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-slate-300 underline-offset-2 hover:text-slate-900 transition-colors"
              >
                setup a call
              </a>.
            </p>
          </div>

          <div className="border border-slate-100 rounded-2xl p-6 max-w-md">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="py-10 text-center"
              >
                <p className="font-serif text-[17px] text-slate-700 mb-2" style={{ fontStyle: 'italic' }}>
                  Your email client is open — hit send!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="font-mono text-[11px] text-slate-400 hover:text-slate-700 transition-colors tracking-widest uppercase"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-7"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <Field label="Name" value={form.name} onChange={set('name')} required />
                  <Field label="Email" type="email" value={form.email} onChange={set('email')} required />
                </div>
                <Field label="Message" type="textarea" value={form.message} onChange={set('message')} required />
                <div className="flex items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white text-[13px] font-semibold rounded-xl hover:bg-slate-700 active:scale-95 transition-all duration-150"
                  >
                    Send Message
                    <ArrowRight size={14} strokeWidth={2} />
                  </button>
                  <p className="font-mono text-[10px] text-slate-400 tracking-wide">
                    Opens your email client
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
          </div>
        </Section>

        {/* ── Signature watermark ───────────────────────────────── */}
        <footer className="border-t border-slate-100 pt-16 pb-28 text-center overflow-hidden">
          <p
            className="font-serif font-bold text-slate-100 leading-none select-none pointer-events-none"
            style={{ fontSize: 'clamp(3.5rem, 14vw, 7rem)', fontStyle: 'italic' }}
            aria-hidden
          >
            Aashi Shah
          </p>
        </footer>

      </div>

      {/* ── Floating Dock ──────────────────────────────────────── */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.45, ease }}
          className="flex items-center gap-0.5 px-3 py-2.5 bg-white/75 backdrop-blur-md rounded-2xl shadow-lg shadow-black/[0.06]"
          aria-label="Social links"
        >
          <DockIcon href="https://linkedin.com/in/aashi-shah3" label="LinkedIn">
            <Linkedin size={17} strokeWidth={1.75} />
          </DockIcon>
          <div className="w-px h-4 bg-slate-200 mx-2" aria-hidden />
          <DockIcon href="https://github.com/aashi43110" label="GitHub">
            <Github size={17} strokeWidth={1.75} />
          </DockIcon>
          <div className="w-px h-4 bg-slate-200 mx-2" aria-hidden />
          <DockIcon href="mailto:aashis3@illinois.edu" label="Email">
            <Mail size={17} strokeWidth={1.75} />
          </DockIcon>
        </motion.nav>
      </div>
    </div>
  );
}

function DockIcon({ href, label, children }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel="noreferrer"
      aria-label={label}
      whileHover={{ scale: 1.2, y: -2 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:text-accent hover:bg-red-50 transition-colors duration-150"
    >
      {children}
    </motion.a>
  );
}
