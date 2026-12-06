import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  GraduationCap,
  Handshake,
  Heart,
  Mail,
  Send,
  User,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { BRAND, COLLABORATION_TRACKS } from '../data/siteData';

type RoleCategory = 'student' | 'corporate' | 'institution' | 'volunteer';

const ROLES: {
  id: RoleCategory;
  label: string;
  sublabel: string;
  icon: typeof User;
  orgPlaceholder: string;
}[] = [
  {
    id: 'student',
    label: 'Student / Learner',
    sublabel: 'Join workshops & cohorts',
    icon: User,
    orgPlaceholder: 'University, College, or School Name',
  },
  {
    id: 'corporate',
    label: 'Corporate Partner',
    sublabel: 'CSR, hiring & sponsorships',
    icon: Building2,
    orgPlaceholder: 'Company / Organization Name',
  },
  {
    id: 'institution',
    label: 'Educational Institution',
    sublabel: 'Host campus programs',
    icon: GraduationCap,
    orgPlaceholder: 'School / College / University Name',
  },
  {
    id: 'volunteer',
    label: 'Volunteer / Mentor',
    sublabel: 'Teach, guide & empower',
    icon: Heart,
    orgPlaceholder: 'Current Role / Expertise Area',
  },
];

export default function CollaborationHubSection() {
  const [role, setRole] = useState<RoleCategory>('corporate');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedRoleMeta = ROLES.find((r) => r.id === role)!;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `[Dokkhozatra ${selectedRoleMeta.label}] Inquiry from ${fullName || 'Partner'}`
  )}&body=${encodeURIComponent(
    `Name: ${fullName}\nRole: ${selectedRoleMeta.label}\nOrganization: ${organization}\nEmail: ${email}\n\nMessage:\n${message}`
  )}`;

  return (
    <section
      id="collaborate"
      className="py-20 lg:py-28 bg-[#0B131E] text-white relative overflow-hidden scroll-mt-20 bg-dot-grid-dark"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-indigo-500/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Collaboration Tracks */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">
                <Handshake className="w-4 h-4" />
                Collaboration & Partnership Hub
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
                Let’s Build a Skill-First Bangladesh Together.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Whether you represent a forward-thinking company, an educational institution, or
                want to volunteer as a mentor—Dokkhozatra makes high-impact collaboration seamless.
              </p>
            </div>

            <div className="space-y-3.5">
              {COLLABORATION_TRACKS.map((track, idx) => (
                <motion.div
                  key={track.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] hover:border-emerald-400/30 transition-all"
                >
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-emerald-300 mb-1.5">
                    {track.badge}
                  </span>
                  <h3 className="font-display text-base font-bold text-white mb-1">
                    {track.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {track.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Interactive "Get Involved" Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white text-slate-950 p-6 sm:p-9 shadow-2xl border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
                    <Sparkles className="w-3.5 h-3.5" />
                    Get Involved
                  </span>
                  <h3 className="font-display text-2xl font-bold text-slate-950 mt-0.5">
                    Start a Conversation
                  </h3>
                </div>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {BRAND.email}
                </a>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-slate-950">
                    Thank you, {fullName}!
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Your <strong>{selectedRoleMeta.label}</strong> inquiry is ready. Click below to
                    send it directly to our team via email, or submit another request.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-600/20"
                    >
                      <Mail className="w-4 h-4" />
                      Send Directly to {BRAND.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setEmail('');
                        setOrganization('');
                        setMessage('');
                      }}
                      className="px-5 py-3 rounded-full bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      Reset Form
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Role Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      I am connecting as a:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ROLES.map((item) => {
                        const Icon = item.icon;
                        const active = role === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setRole(item.id)}
                            className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                              active
                                ? 'bg-slate-950 text-white border-slate-950 shadow-md'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100/80'
                            }`}
                          >
                            <span
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-emerald-500 text-white'
                                  : 'bg-white text-slate-600 border border-slate-200'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div>
                              <div className="font-display font-bold text-sm leading-tight">
                                {item.label}
                              </div>
                              <div
                                className={`text-[11px] mt-0.5 ${
                                  active ? 'text-slate-300' : 'text-slate-500'
                                }`}
                              >
                                {item.sublabel}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Tanvir Ahmed"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="organization"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {selectedRoleMeta.orgPlaceholder}
                    </label>
                    <input
                      id="organization"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={selectedRoleMeta.orgPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      How would you like to collaborate?
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your campus, organization, or how you want to join the Dokkhozatra movement..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-950 text-white font-semibold text-sm sm:text-base hover:bg-emerald-600 transition-all duration-300 shadow-lg shadow-slate-900/15 hover:shadow-emerald-600/25 active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Connect With Dokkhozatra
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
