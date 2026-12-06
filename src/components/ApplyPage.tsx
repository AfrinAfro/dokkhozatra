import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  APPLY_INTEREST_OPTIONS,
  APPLY_STATUS_OPTIONS,
  BRAND_INFO,
} from '../data/siteContent';

interface ApplyPageProps {
  onBackHome: () => void;
}

export default function ApplyPage({ onBackHome }: ApplyPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [profession, setProfession] = useState('');
  const [status, setStatus] = useState('University Student');
  const [interests, setInterests] = useState<string[]>(['AI & Automation', 'Entrepreneurship']);
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [portfolio, setPortfolio] = useState('');
  const [learningGoal, setLearningGoal] = useState('');
  const [motivation, setMotivation] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mailtoBody = `Full Name: ${fullName}
Email: ${email}
Phone: ${phone}
Current Profession / Student Status: ${profession}
Category: ${status}
Areas of Interest: ${interests.join(', ')}
Skill Level: ${skillLevel}
Portfolio / Social Profile: ${portfolio}

Learning Goal:
${learningGoal}

Why I want to join Dokkhozatra:
${motivation}`;

  const mailtoUrl = `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
    `[Dokkhozatra Application] ${fullName}`
  )}&body=${encodeURIComponent(mailtoBody)}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] bg-editorial-dots pb-24 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#CCFF00]/25 blur-[120px]"
      />

      {/* Floating Glass Top Bar */}
      <div className="sticky top-0 z-40 px-4 sm:px-6 pt-3">
        <div className="max-w-6xl mx-auto rounded-full bg-[#FAF9F6]/85 backdrop-blur-xl border border-black/10 px-5 h-14 flex items-center justify-between gap-4 shadow-sm">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#121212] hover:text-[#FF5E3A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </button>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#CCFF00] border border-black/10 font-mono-spec text-[11px] font-bold uppercase text-[#121212]">
            <span className="w-2 h-2 rounded-full bg-[#121212] animate-pulse" />
            Applications open
          </span>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="max-w-2xl mb-10">
          <span className="font-bn text-sm font-bold text-[#FF5E3A]">
            {BRAND_INFO.bnName} · {BRAND_INFO.sloganBn}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.03em] text-[#121212] mt-1">
            Join Dokkhozatra.
          </h1>
          <p className="text-base text-neutral-600 mt-3 leading-relaxed">
            Build your future with practical skills, mentorship, and real-world opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Application Form */}
          <div className="lg:col-span-8 bg-white border border-black/10 rounded-[28px] p-6 sm:p-9 shadow-[0_24px_60px_-24px_rgba(18,18,18,0.14)]">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-5"
              >
                <div className="w-16 h-16 rounded-full bg-[#CCFF00] border border-black/10 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#121212]" />
                </div>
                <h2 className="font-display font-extrabold text-3xl text-[#121212]">
                  Application Ready, {fullName}!
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Click below to deliver your application directly to our mentor review team at{' '}
                  <strong className="text-[#121212]">{BRAND_INFO.email}</strong> or confirm via
                  WhatsApp.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#121212] text-[#CCFF00] font-display font-bold text-sm hover:bg-[#CCFF00] hover:text-[#121212] border border-[#121212] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Send to {BRAND_INFO.email}
                  </a>
                  <a
                    href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
                      `Hi Dokkhozatra! I just applied as ${fullName} (${status}) for ${interests.join(', ')}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#CCFF00] text-[#121212] font-display font-bold text-sm border border-black/10 hover:bg-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Confirm on WhatsApp
                  </a>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="apply-name"
                      className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="apply-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm focus:outline-none focus:bg-white focus:border-[#121212] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="apply-email"
                      className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="apply-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm focus:outline-none focus:bg-white focus:border-[#121212] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="apply-phone"
                      className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="apply-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm focus:outline-none focus:bg-white focus:border-[#121212] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="apply-profession"
                      className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-1.5"
                    >
                      Current Profession / Student Status
                    </label>
                    <input
                      id="apply-profession"
                      type="text"
                      value={profession}
                      onChange={(e) => setProfession(e.target.value)}
                      placeholder="e.g. Student, Designer"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm focus:outline-none focus:bg-white focus:border-[#121212] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <span className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-2.5">
                    Age Range / Current Status
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {APPLY_STATUS_OPTIONS.map((opt) => {
                      const active = status === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setStatus(opt)}
                          className={`px-3.5 py-2 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#121212] text-[#CCFF00] border-[#121212]'
                              : 'bg-[#FAF9F6] text-neutral-700 border-black/10 hover:border-black/30'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-2.5">
                    Area of Interest (Select one or more)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {APPLY_INTEREST_OPTIONS.map((item) => {
                      const selected = interests.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleInterest(item)}
                          className={`px-3.5 py-2 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#CCFF00] text-[#121212] border-black/20 shadow-2xs'
                              : 'bg-white text-neutral-700 border-black/10 hover:border-black/30'
                          }`}
                        >
                          {selected ? '✓ ' : '+ '}
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="apply-level"
                      className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-1.5"
                    >
                      Current Skill Level
                    </label>
                    <select
                      id="apply-level"
                      value={skillLevel}
                      onChange={(e) => setSkillLevel(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm focus:outline-none focus:bg-white focus:border-[#121212]"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="apply-portfolio"
                      className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-1.5"
                    >
                      Portfolio / Social Profile
                    </label>
                    <input
                      id="apply-portfolio"
                      type="text"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="LinkedIn / Facebook / Behance / GitHub"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm focus:outline-none focus:bg-white focus:border-[#121212]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apply-goal"
                    className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-1.5"
                  >
                    Learning Goal
                  </label>
                  <textarea
                    id="apply-goal"
                    rows={3}
                    value={learningGoal}
                    onChange={(e) => setLearningGoal(e.target.value)}
                    placeholder="What would you like to achieve through Dokkhozatra?"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm focus:outline-none focus:bg-white focus:border-[#121212] resize-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="apply-motivation"
                    className="block font-mono-spec text-[11px] font-bold uppercase text-neutral-600 mb-1.5"
                  >
                    Why do you want to join Dokkhozatra?
                  </label>
                  <textarea
                    id="apply-motivation"
                    rows={3}
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    placeholder="Tell us your motivation…"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm focus:outline-none focus:bg-white focus:border-[#121212] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#121212] text-[#CCFF00] font-display font-bold text-base hover:bg-[#CCFF00] hover:text-[#121212] border border-[#121212] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Apply to Dokkhozatra
                </button>
              </form>
            )}
          </div>

          {/* Right Contact & Support Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-[#121212] text-[#FAF9F6] border border-white/10 rounded-[28px] p-6 sm:p-7 shadow-xl space-y-5">
              <span className="font-mono-spec text-[11px] uppercase tracking-widest text-[#CCFF00] font-bold">
                // Contact Information
              </span>

              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-start gap-3 hover:text-[#CCFF00] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#CCFF00] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-neutral-400">Email</div>
                    <div className="font-semibold">{BRAND_INFO.email}</div>
                  </div>
                </a>

                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-[#CCFF00] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#CCFF00] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-neutral-400">WhatsApp Support</div>
                    <div className="font-semibold">{BRAND_INFO.whatsappDisplay}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF5E3A] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-neutral-400">Location</div>
                    <div className="font-semibold">{BRAND_INFO.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#FF5E3A] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-neutral-400">Support Hours</div>
                    <div className="font-semibold">{BRAND_INFO.supportHours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#CCFF00] text-[#121212] border border-black/10 rounded-[28px] p-6 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 font-mono-spec text-[11px] uppercase font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Response Promise
              </div>
              <p className="text-sm font-medium leading-relaxed">
                Our team usually responds within <strong>24 hours</strong>. Every application is
                reviewed personally by a Dokkhozatra mentor.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
