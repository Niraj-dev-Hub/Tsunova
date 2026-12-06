import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { servicesData } from '../data/services';
import WhatsAppIcon from './WhatsAppIcon';

interface FormState {
  fullName: string;
  email: string;
  businessName: string;
  serviceRequired: string;
  budgetRange: string;
  projectDetails: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  serviceRequired?: string;
  projectDetails?: string;
}

const budgetOptions = [
  'STARTER (NPR 9,999)',
  'STANDARD (NPR 19,999)',
  'PREMIUM (NPR 29,999)',
  'Custom Solution / Management System',
];

export default function Contact() {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    businessName: '',
    serviceRequired: '',
    budgetRange: '',
    projectDetails: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [submissionError, setSubmissionError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const pkg = searchParams.get('package');
    const service = searchParams.get('service');
    const industry = searchParams.get('industry');

    setForm((prev) => ({
      ...prev,
      budgetRange: pkg || prev.budgetRange,
      serviceRequired: service || prev.serviceRequired,
      projectDetails:
        industry && !prev.projectDetails
          ? `Interested in a digital solution for: ${industry}.`
          : prev.projectDetails,
    }));
  }, [searchParams]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select a service.';
    }
    if (!form.projectDetails.trim() || form.projectDetails.trim().length < 15) {
      nextErrors.projectDetails =
        'Please share a brief overview of your project (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmissionError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result: { error?: string } = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'We could not send your inquiry. Please try again.');
      }

      setSubmittedData({
        ...form,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        businessName: form.businessName.trim(),
        serviceRequired: form.serviceRequired.trim(),
        budgetRange: form.budgetRange.trim(),
        projectDetails: form.projectDetails.trim(),
      });
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'We could not send your inquiry. Please try again or contact us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSubmissionError('');
    setForm({
      fullName: '',
      email: '',
      businessName: '',
      serviceRequired: '',
      budgetRange: '',
      projectDetails: '',
    });
  };

  return (
    <section id="contact" className="rgb-wash-teal border-t border-[#E5E5E5] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Context & Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="text-xs font-medium text-[#666666] mb-3">
                Start a Conversation
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
                Have a Project in Mind?
              </h2>
              <p className="mt-3 text-base text-[#666666] leading-relaxed">
                Let&apos;s discuss how we can help your business build a stronger digital presence.
              </p>
            </div>

            {/* Direct CTA Cards */}
            <div className="space-y-4">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rgb-card-teal group flex items-center justify-between gap-4 p-5 border rounded-lg transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md bg-[#111111] text-white flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">
                      Let&apos;s Talk on WhatsApp
                    </p>
                    <p className="text-xs text-[#666666] tabular-nums">
                      {siteConfig.phone} (Direct Chat)
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#666666] transition-transform group-hover:translate-x-1 group-hover:text-[#111111]" />
              </a>

              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                  'Project Inquiry — Tsunova IT Solutions'
                )}`}
                className="rgb-card-teal group flex items-center justify-between gap-4 p-5 border rounded-lg transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md border border-[#E5E5E5] bg-[#FAFAFA] text-[#111111] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">
                      Send an Email
                    </p>
                    <p className="text-xs text-[#666666] break-all">
                      {siteConfig.email}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#666666] transition-transform group-hover:translate-x-1 group-hover:text-[#111111]" />
              </a>
            </div>

            <div className="pt-4 border-t border-[#E5E5E5] text-xs text-[#666666] space-y-1">
              <p className="font-medium text-[#111111]">{siteConfig.location}</p>
              <p>{siteConfig.businessHours}</p>
            </div>
          </motion.div>

          {/* Right Form Container */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rgb-card-teal border rounded-lg p-6 sm:p-8 lg:p-10">
              {submittedData ? (
                <div className="space-y-6 py-4">
                  <div className="w-11 h-11 rounded-md bg-[#111111] text-white flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>

                  <div>
                    <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#111111]">
                      Inquiry Sent Successfully
                    </h3>
                    <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                      Thank you, <span className="font-medium text-[#111111]">{submittedData.fullName}</span>. Your inquiry has been emailed to Tsunova. We&apos;ll get back to you as soon as possible.
                    </p>
                  </div>

                  <div className="p-4 rounded-md bg-[#FAFAFA] border border-[#E5E5E5] text-xs space-y-1.5 text-[#333333]">
                    <p>
                      <span className="font-medium text-[#111111]">Service:</span>{' '}
                      {submittedData.serviceRequired}
                    </p>
                    {submittedData.budgetRange && (
                      <p>
                        <span className="font-medium text-[#111111]">Budget / Package:</span>{' '}
                        {submittedData.budgetRange}
                      </p>
                    )}
                    {submittedData.businessName && (
                      <p>
                        <span className="font-medium text-[#111111]">Business:</span>{' '}
                        {submittedData.businessName}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#111111] text-white rounded-md hover:bg-[#2A2A2A] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Continue on WhatsApp
                    </a>

                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                        `Project Inquiry: ${submittedData.serviceRequired}`
                      )}&body=${encodeURIComponent(
                        `Name: ${submittedData.fullName}\nEmail: ${submittedData.email}\nBusiness: ${
                          submittedData.businessName || 'N/A'
                        }\nBudget: ${submittedData.budgetRange || 'Flexible'}\n\n${
                          submittedData.projectDetails
                        }`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-white text-[#111111] border border-[#E5E5E5] rounded-md hover:border-[#111111] transition-colors"
                    >
                      Send via Email App
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 text-sm font-medium text-[#666666] hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submissionError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-md border border-[#F0B8B8] bg-[#FFF5F5] p-3 text-sm text-[#9B2222]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{submissionError}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-medium text-[#111111] mb-1.5"
                      >
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="e.g. Aarav Shrestha"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#111111] transition-colors ${
                          errors.fullName ? 'border-[#B91C1C]' : 'border-[#E5E5E5]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-[#111111] mb-1.5"
                      >
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#111111] transition-colors ${
                          errors.email ? 'border-[#B91C1C]' : 'border-[#E5E5E5]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-xs font-medium text-[#111111] mb-1.5"
                      >
                        Business / Organization Name
                      </label>
                      <input
                        id="businessName"
                        type="text"
                        value={form.businessName}
                        onChange={(e) =>
                          setForm({ ...form, businessName: e.target.value })
                        }
                        placeholder="Optional"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E5E5] rounded-md text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#111111] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="block text-xs font-medium text-[#111111] mb-1.5"
                      >
                        Service Required <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="serviceRequired"
                        value={form.serviceRequired}
                        onChange={(e) =>
                          setForm({ ...form, serviceRequired: e.target.value })
                        }
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-[#111111] focus:outline-none focus:border-[#111111] transition-colors ${
                          errors.serviceRequired ? 'border-[#B91C1C]' : 'border-[#E5E5E5]'
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {servicesData.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="School Website">School Website</option>
                        <option value="Hotel Website">Hotel Website</option>
                        <option value="Cafe Website">Cafe Website</option>
                        <option value="E-commerce Website">E-commerce Website</option>
                        <option value="Business Website">Business Website</option>
                        <option value="Personal Portfolio">Personal Portfolio</option>
                      </select>
                      {errors.serviceRequired && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.serviceRequired}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budgetRange"
                      className="block text-xs font-medium text-[#111111] mb-1.5"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budgetRange"
                      value={form.budgetRange}
                      onChange={(e) =>
                        setForm({ ...form, budgetRange: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E5E5] rounded-md text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
                    >
                      <option value="">Select a package or budget range...</option>
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="projectDetails"
                      className="block text-xs font-medium text-[#111111] mb-1.5"
                    >
                      Project Details <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="projectDetails"
                      rows={4}
                      value={form.projectDetails}
                      onChange={(e) =>
                        setForm({ ...form, projectDetails: e.target.value })
                      }
                      placeholder="Tell us about your goals, target timeline, and key pages or features needed..."
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#111111] transition-colors resize-y ${
                        errors.projectDetails ? 'border-[#B91C1C]' : 'border-[#E5E5E5]'
                      }`}
                    />
                    {errors.projectDetails && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.projectDetails}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#666666]">
                      Your inquiry will be sent securely to our email.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="rgb-primary-button group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
                      {!isSubmitting && (
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
