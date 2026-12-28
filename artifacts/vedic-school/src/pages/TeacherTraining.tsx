import React, { useState } from 'react';
import {
  ArrowRight,
  Send,
  PhoneCall,
  GraduationCap,
  Users,
  User,
  UserRound,
  Mail,
  Briefcase,
  MessageSquare,
  CheckCircle2,
  Check,
  Video,
  Presentation,
} from 'lucide-react';
import { FadeIn, FAQAccordion } from '@/components/ui-patterns';
import { Roadmap, type RoadmapStep } from '@/components/Roadmap';
import { Button } from '@/components/Button';
import { WhatsAppPhoneInput } from '@/components/WhatsAppPhoneInput';
import { CustomSelect } from '@/components/CustomSelect';
import { Country, DEFAULT_COUNTRY, validatePhoneNumber, normalizeWhatsAppNumber } from '@/data/countries';
import { TEACHER_TRAINING_FAQS } from '@/data/faqs';
import { submitInquiry } from '@/lib/supabase';
import { trackCtaClick, trackTeacherApplication } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import teachingPhoto from '@assets/meenakshi-teaching-online-portrait.jpg';
import { Seo } from '@/seo/Seo';
import { getTeacherTrainingSchema } from '@/seo/schema';

const lookingFor = [
  {
    title: 'Strong in Maths',
    body: "You're confident with school Maths and curious about why a method works, not just how to use it.",
  },
  {
    title: 'Good with children',
    body: 'You can explain one idea in more than one way, and stay patient when a child is stuck.',
  },
  {
    title: 'Teaching experience welcome, not required',
    body: 'Teachers, tutors, graduates, parents returning to work and career-changers can all apply. We train you in the method.',
  },
  {
    title: 'Set up to teach online',
    body: 'A laptop, a steady internet connection and a quiet place to teach from.',
  },
];

const trainingFacts = [
  { Icon: Video, label: 'Live online sessions' },
  { Icon: UserRound, label: 'Taught by Meenakshi Koul' },
  { Icon: Presentation, label: 'Practice teaching with feedback' },
  { Icon: Users, label: 'Then teach our batches' },
];

// Modules follow the shape of established teacher programmes: method, content, classroom skills, practicum.
const modules = [
  {
    title: 'Our method: diagnose, rebuild, accelerate',
    body: 'How every class at The Vedic School is taught, and why speed comes last.',
    topics: [
      "Finding out what a child already knows",
      'Spotting the gap behind a wrong answer',
      'Rebuilding a weak foundation before moving on',
      'Knowing when a child is ready for a faster method',
    ],
  },
  {
    title: 'The Vedic Maths methods, and why they work',
    body: 'Each method with the algebra behind it, so you can explain the reasoning instead of handing over a trick.',
    topics: [
      'Multiplying numbers near a base (Nikhilam)',
      'Vertically and crosswise multiplication',
      'Squaring numbers ending in 5',
      'Division and digit-sum checks',
      'Squares, square roots and cube roots',
      'When a method applies, and when it doesn’t',
    ],
  },
  {
    title: 'Teaching a live online class',
    body: 'How to run a batch of up to 10 children so you still see every child’s working.',
    topics: [
      'Planning a one-hour class',
      'Keeping every child involved on screen',
      'Checking each child’s working as they go',
      'Running the weekly doubt class',
    ],
  },
  {
    title: 'Practice teaching',
    body: 'You teach before you take a batch of your own.',
    topics: [
      'Watching live classes',
      'Teaching practice sessions',
      'Feedback from Meenakshi on each one',
    ],
  },
];

const steps: RoadmapStep[] = [
  { icon: Send, title: 'Apply', body: 'Tell us about your Maths background.' },
  { icon: PhoneCall, title: 'Selection call', body: 'We talk through the training, the fee and the schedule.' },
  { icon: GraduationCap, title: 'Training', body: 'Live online sessions with Meenakshi Koul.' },
  { icon: Users, title: 'Teach', body: 'Take your own Vedic Maths batches at The Vedic School.' },
];

const BACKGROUNDS = [
  'Maths teacher or tutor',
  'Teacher of another subject',
  'Graduate in Maths, science or engineering',
  'Working professional',
  'Parent returning to work',
  'Something else',
];

const inputClass =
  'w-full h-[52px] pl-10 pr-4 rounded-xl bg-white border border-[#E5DCD1] text-foreground placeholder:text-foreground/40 text-[15px] sm:text-base focus:outline-none focus:border-primary/70 focus:ring-2 focus:ring-primary/15 transition-all shadow-2xs';
const inputErrorClass = 'border-primary/60 bg-primary/5 focus:border-primary';

interface FormData {
  name: string;
  email: string;
  whatsappNumber: string;
  background: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const EMPTY_FORM: FormData = { name: '', email: '', whatsappNumber: '', background: '', message: '' };

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="text-primary text-xs mt-1.5 flex items-center gap-1 font-medium">
      <span>•</span> {message}
    </p>
  );
}

function ApplicationForm() {
  const [selectedCountry, setSelectedCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submitError) setSubmitError(null);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    // Required here: shortlisted applicants are called for a selection call.
    const phoneValidation = validatePhoneNumber(formData.whatsappNumber, selectedCountry.code);
    if (!formData.whatsappNumber.trim()) {
      newErrors.whatsappNumber = 'Please enter your WhatsApp number.';
    } else if (!phoneValidation.isValid) {
      newErrors.whatsappNumber = phoneValidation.error || 'Please enter a valid phone number.';
    }

    if (!formData.background) newErrors.background = 'Please select an option.';
    if (!formData.message.trim()) newErrors.message = 'Please tell us a little about yourself.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);

    // Saved alongside contact-form inquiries, so applications reach the same sheet.
    const result = await submitInquiry({
      name: formData.name.trim(),
      email: formData.email.trim(),
      whatsapp: normalizeWhatsAppNumber(formData.whatsappNumber, selectedCountry.dialCode),
      whatsapp_country: selectedCountry.name,
      whatsapp_country_code: selectedCountry.dialCode,
      grade: null,
      inquiry_type: 'Teacher training application',
      message: `Background: ${formData.background}\n\n${formData.message.trim()}`,
    });

    setIsSubmitting(false);

    if (result.success) {
      setIsSubmitted(true);
      trackTeacherApplication(formData.background);
    } else {
      setSubmitError(result.error || 'Failed to send your application. Please try again.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-10 sm:py-14 animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-secondary/15 text-secondary flex items-center justify-center mx-auto mb-5 shadow-xs">
          <CheckCircle2 className="w-9 h-9" strokeWidth={2.2} />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-foreground mb-3">Application sent</h3>
        <p className="text-foreground/75 leading-relaxed max-w-md mx-auto">
          Thank you for applying. We read every application, and we'll contact you on WhatsApp or email to set up a selection call.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
        <div>
          <label htmlFor="apply-name" className="block text-[14px] font-medium text-foreground/90 mb-1.5">
            Name <span className="text-primary">*</span>
          </label>
          <div className="relative flex items-center">
            <User className="w-4 h-4 text-foreground/45 pointer-events-none absolute left-3.5" />
            <input
              id="apply-name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter your name"
              className={cn(inputClass, errors.name && inputErrorClass)}
              required
            />
          </div>
          <FieldError message={errors.name} />
        </div>

        <div>
          <label htmlFor="apply-email" className="block text-[14px] font-medium text-foreground/90 mb-1.5">
            Email <span className="text-primary">*</span>
          </label>
          <div className="relative flex items-center">
            <Mail className="w-4 h-4 text-foreground/45 pointer-events-none absolute left-3.5" />
            <input
              id="apply-email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="Enter your email address"
              className={cn(inputClass, errors.email && inputErrorClass)}
              required
            />
          </div>
          <FieldError message={errors.email} />
        </div>
      </div>

      {/* Full-width rows: the phone input's country picker needs the room. */}
      <div className="grid grid-cols-1 gap-3.5 sm:gap-4">
        <div>
          <label htmlFor="apply-whatsapp" className="block text-[14px] font-medium text-foreground/90 mb-1.5">
            WhatsApp number <span className="text-primary">*</span>
          </label>
          <WhatsAppPhoneInput
            id="apply-whatsapp"
            country={selectedCountry}
            onCountryChange={(c) => {
              setSelectedCountry(c);
              if (errors.whatsappNumber) setErrors((prev) => ({ ...prev, whatsappNumber: undefined }));
            }}
            phoneNumber={formData.whatsappNumber}
            onPhoneNumberChange={(val) => handleInputChange('whatsappNumber', val)}
            error={errors.whatsappNumber}
            themeColor="terracotta"
            disabled={isSubmitting}
            required
          />
        </div>

        <div>
          <label htmlFor="apply-background" className="block text-[14px] font-medium text-foreground/90 mb-1.5">
            Your background <span className="text-primary">*</span>
          </label>
          <CustomSelect
            id="apply-background"
            value={formData.background}
            onChange={(val) => handleInputChange('background', val)}
            options={BACKGROUNDS}
            placeholder="Select an option"
            icon={<Briefcase className="w-4 h-4" />}
            hasError={Boolean(errors.background)}
            disabled={isSubmitting}
          />
          <FieldError message={errors.background} />
        </div>
      </div>

      <div>
        <label htmlFor="apply-message" className="block text-[14px] font-medium text-foreground/90 mb-1.5">
          About you <span className="text-primary">*</span>
        </label>
        <div className="relative flex items-start">
          <MessageSquare className="w-4 h-4 text-foreground/45 pointer-events-none absolute left-3.5 top-3.5" />
          <textarea
            id="apply-message"
            value={formData.message}
            onChange={(e) => handleInputChange('message', e.target.value)}
            placeholder="Your Maths background, any teaching you've done, and why you'd like to teach Vedic Maths."
            className={cn(
              'w-full h-[130px] pl-10 pr-4 py-3 rounded-xl bg-white border border-[#E5DCD1] text-foreground placeholder:text-foreground/40 text-[15px] sm:text-base focus:outline-none focus:border-primary/70 focus:ring-2 focus:ring-primary/15 transition-all shadow-2xs resize-none leading-relaxed',
              errors.message && inputErrorClass
            )}
            required
          />
        </div>
        <FieldError message={errors.message} />
      </div>

      {submitError && (
        <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs sm:text-sm font-medium leading-relaxed">
          {submitError}
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-[52px] px-6 rounded-xl bg-primary hover:bg-[#A84824] active:scale-[0.99] text-white font-medium text-[15px] sm:text-[16px] shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
        >
          {isSubmitting ? (
            <span>Sending application...</span>
          ) : (
            <>
              <span>Send application</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default function TeacherTraining() {
  const scrollToApply = () => {
    trackCtaClick('apply_to_train', 'hero', 'teacher_training');
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Seo
        title="Vedic Maths Teacher Training | The Vedic School"
        description="Train with Meenakshi Koul to teach Vedic Maths, live online, then teach The Vedic School's classes for children aged 9 to 15. No teaching experience needed."
        path="/teacher-training"
        schema={getTeacherTrainingSchema()}
      />

      {/* 1. HERO. No fade, so it is visible before JavaScript loads. */}
      <section className="pt-32 pb-6 lg:pt-36 lg:pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center max-w-6xl mx-auto">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-[2.15rem] sm:text-5xl xl:text-[3.5rem] text-foreground leading-[1.1] tracking-tight">
                Teach Vedic Maths the way <span className="whitespace-nowrap">we do</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-foreground/80 leading-relaxed max-w-xl">
                Train with Meenakshi Koul in the method behind The Vedic School, then teach our live online classes for children aged 9 to 15.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                <Button size="lg" onClick={scrollToApply}>
                  Apply to train
                </Button>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 px-2 py-3 text-lg font-medium text-foreground hover:text-primary transition-colors"
                >
                  How it works <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src={teachingPhoto}
                alt="Meenakshi Koul beside the whiteboard she teaches from"
                className="w-full max-w-md mx-auto lg:max-w-none aspect-square object-cover object-[30%_30%] rounded-[2rem]"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE'RE LOOKING FOR */}
      <section className="py-10 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 lg:items-center max-w-6xl mx-auto">
            <FadeIn className="lg:col-span-5">
              <h2 className="font-serif text-3xl lg:text-[2rem] text-foreground leading-tight">Who we're looking for</h2>
              <p className="mt-5 text-lg text-foreground/80 leading-relaxed">
                The Vedic School is growing, and every class follows the same approach. So we train each teacher in it before they take a batch.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="lg:col-span-7">
              <dl className="space-y-6">
                {lookingFor.map((point) => (
                  <div key={point.title} className="border-l-2 border-secondary pl-5">
                    <dt className="font-serif text-xl text-foreground">{point.title}</dt>
                    <dd className="mt-1 text-foreground/80 leading-relaxed">{point.body}</dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. WHAT THE TRAINING COVERS */}
      <section className="py-10 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="font-serif text-3xl lg:text-[2rem] text-foreground leading-tight">What the training covers</h2>
              <p className="mt-3 text-lg text-foreground/75 max-w-[62ch]">
                Meenakshi has taught Maths for over 20 years. The training passes on how she teaches, not just what she teaches.
              </p>
              <ul className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
                {trainingFacts.map(({ Icon, label }) => (
                  <li key={label} className="flex items-center gap-3 text-foreground">
                    <span className="shrink-0 w-10 h-10 rounded-full bg-block-terracotta-light flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-medium leading-snug">{label}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
            <ol className="mt-10 border-b border-foreground/10">
              {modules.map((module, i) => (
                <li key={module.title} className="border-t border-foreground/10">
                  <FadeIn delay={i * 0.06} className="grid md:grid-cols-12 gap-4 md:gap-10 py-8">
                    <div className="md:col-span-5 flex gap-5">
                      <span className="font-serif text-3xl text-primary leading-none tabular-nums pt-0.5" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl text-foreground leading-snug">{module.title}</h3>
                        <p className="mt-2 text-foreground/75 leading-relaxed">{module.body}</p>
                      </div>
                    </div>
                    <ul className="md:col-span-7 grid sm:grid-cols-2 gap-x-8 gap-y-3 pl-[3.25rem] md:pl-0 md:pt-1.5">
                      {module.topics.map((topic) => (
                        <li key={topic} className="flex gap-2.5 text-foreground/85 leading-snug">
                          <Check className="w-4 h-4 mt-1 shrink-0 text-secondary" strokeWidth={2.25} aria-hidden="true" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS: roadmap */}
      <section id="how-it-works" className="py-10 md:py-12 scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="font-serif text-3xl lg:text-[2rem] text-foreground leading-tight">How it works</h2>
              <p className="mt-3 text-lg text-foreground/75 max-w-[62ch]">
                The training is paid and runs live online. We share the fee and schedule on the selection call.
              </p>
            </FadeIn>
            <Roadmap steps={steps} />
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-10 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 max-w-6xl mx-auto">
            <FadeIn className="lg:col-span-4">
              <h2 className="font-serif text-3xl lg:text-[2rem] text-foreground leading-tight lg:pt-[18px]">Questions teachers ask</h2>
            </FadeIn>
            <div className="lg:col-span-8">
              <FAQAccordion items={TEACHER_TRAINING_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. APPLY */}
      <section id="apply" className="py-16 md:py-20 bg-[#F0EBE1] border-t border-border/30 scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 max-w-6xl mx-auto">
            <FadeIn className="lg:col-span-4">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-tight">Apply to train</h2>
              <p className="mt-4 text-lg text-foreground/75 leading-relaxed">
                Tell us a little about yourself. If it looks like a fit, we'll contact you to set up a selection call.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="lg:col-span-8">
              <div className="bg-white/90 border border-[#E8DFCFA0] shadow-[0_12px_40px_-10px_rgba(59,66,76,0.08)] rounded-[2rem] p-6 sm:p-7 md:p-8">
                <ApplicationForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
