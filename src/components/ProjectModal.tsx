import { useState, useEffect, type FormEvent } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'Web Development',
  'App Development',
  'Video Editing',
  'Technical & Growth SEO',
  'Digital Marketing',
  'UI/UX & Brand Systems',
];

export function ProjectModal({
  isOpen,
  initialService,
  onClose,
}: ProjectModalProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      if (initialService && SERVICE_OPTIONS.includes(initialService)) {
        setSelectedServices([initialService]);
      } else if (initialService) {
        setSelectedServices(['Web Development']);
      }
    }
  }, [isOpen, initialService]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-[24px] border border-blue-500/35 bg-[#0c1320] p-6 sm:p-8 shadow-[0_0_80px_rgba(0,102,255,0.3)]"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 rounded-full border border-white/10 p-2 text-white/60 hover:text-white hover:border-white/25 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/20 border border-blue-400/40">
                  <CheckCircle2 className="h-7 w-7 text-[#60a5fa]" />
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  Request Received!
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Thanks, <span className="text-white font-medium">{name}</span>. Our
                  team at <span className="text-[#60a5fa]">EOF IT Solution</span>{' '}
                  will review your brief and reply to{' '}
                  <span className="text-white font-medium">{email}</span> within 24
                  hours.
                </p>
                <button
                  onClick={onClose}
                  className="btn-primary mt-7 px-7 py-3 text-sm font-medium cursor-pointer"
                >
                  Back to Site
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <span className="eyebrow-pill mb-3">Start a Project</span>
                <h3 className="text-2xl font-semibold text-white">
                  Tell Us What You&apos;re Building
                </h3>
                <p className="mt-1.5 text-sm text-white/60">
                  Select one or more services and share a quick overview.
                </p>

                {/* Service Chips */}
                <div className="mt-5">
                  <label className="block text-xs font-medium text-white/70 mb-2">
                    Services Needed
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <motion.button
                          type="button"
                          key={service}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => toggleService(service)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-all cursor-pointer ${
                            active
                              ? 'border-blue-400 bg-blue-600/30 text-white shadow-[0_0_16px_rgba(0,102,255,0.38)]'
                              : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25'
                          }`}
                        >
                          {service}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full rounded-xl border border-white/10 bg-[#04070d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-blue-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1.5">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#04070d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-blue-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-medium text-white/70 mb-1.5">
                    Project Goals &amp; Timeline
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your goals (e.g., launch a SaaS web app, 20 monthly Reels, or scale SEO & Google Ads)..."
                    className="w-full rounded-xl border border-white/10 bg-[#04070d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-blue-400 focus:outline-none resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="btn-primary mt-6 w-full inline-flex items-center justify-center gap-2 py-3 text-sm font-medium cursor-pointer"
                >
                  Send Project Brief
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
