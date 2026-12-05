import { FormEvent, useEffect, useState } from 'react';
import { TOUR_DIVISIONS } from '../data/schoolData';
import { ModalLights } from './FestiveDecorations';

function buildMailtoHref(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function triggerMailto(href: string) {
  const link = document.createElement('a');
  link.href = href;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResultModal({ isOpen, onClose }: ResultModalProps) {
  const [examNumber, setExamNumber] = useState('KIS/2026/046');
  const [parentEmail, setParentEmail] = useState('');
  const [studentClass, setStudentClass] = useState<string>(TOUR_DIVISIONS[2]);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setMailtoHref(null);
      setCopied(false);
      setError(null);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedExam = examNumber.trim().toUpperCase();
  const trimmedEmail = parentEmail.trim();
  const emailSubject = `First Term Result Request — ${trimmedExam}`;
  const emailBody = [
    'Hello Kingsphil Results Office,',
    '',
    'Please verify and send the First Term result for:',
    `• Exam Number: ${trimmedExam}`,
    `• Division: ${studentClass}`,
    `• Parent Email: ${trimmedEmail}`,
    '',
    'Thank you and Merry Christmas!',
  ].join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!trimmedExam) {
      setError('Please enter a valid student Exam Number.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid parent email address.');
      return;
    }

    setError(null);
    const href = buildMailtoHref('result@kingsphil.com', emailSubject, emailBody);
    setMailtoHref(href);
    triggerMailto(href);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`To: result@kingsphil.com\nSubject: ${emailSubject}\n\n${emailBody}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="result-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-enter rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 border-gold shadow-2xl p-5 sm:p-6 max-w-md w-full relative overflow-hidden">
        <ModalLights />
        <header className="flex items-start justify-between gap-4 pb-3 sm:pb-4 pt-2 border-b border-light-outline-variant">
          <div>
            <h2
              id="result-modal-title"
              className="font-headline text-title-lg sm:text-headline-md text-light-on-surface"
            >
              Student Result Checker
            </h2>
            <p className="font-mono text-mono-md text-light-primary">
              result@kingsphil.com • Merry Christmas
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close result checker"
            className="w-9 h-9 rounded-full hover:bg-light-surface-container-low inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <form onSubmit={handleSubmit} className="py-4 sm:py-5 flex flex-col gap-3.5">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-light-on-surface">Exam Number</span>
            <input
              type="text"
              required
              value={examNumber}
              onChange={(e) => {
                setExamNumber(e.target.value);
                setMailtoHref(null);
                setError(null);
              }}
              placeholder="e.g. KIS/2026/046"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-light-on-surface">Parent Email</span>
            <input
              type="email"
              required
              value={parentEmail}
              onChange={(e) => {
                setParentEmail(e.target.value);
                setMailtoHref(null);
                setError(null);
              }}
              placeholder="parent@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-light-on-surface">Academic Division</span>
            <select
              value={studentClass}
              onChange={(e) => {
                setStudentClass(e.target.value);
                setMailtoHref(null);
              }}
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            >
              {TOUR_DIVISIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          {error && (
            <div className="p-3 rounded-lg bg-light-surface-container border border-light-error text-light-error font-body text-body-md">
              {error}
            </div>
          )}

          {mailtoHref && (
            <div className="p-3.5 rounded-lg bg-gold-tint border border-gold text-light-on-tertiary-container flex flex-col gap-2">
              <div className="font-title text-title-md">
                Email draft opened for{' '}
                <span className="font-mono text-mono-md text-light-primary">
                  result@kingsphil.com
                </span>
              </div>
              <div className="font-body text-body-md">
                Ref <span className="font-mono text-mono-md">{trimmedExam}</span> • Send the email
                in your mail app to complete your request.
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    mail
                  </span>
                  <span>Open Mail App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-gold text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-label-lg border border-gold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Email Request to result@kingsphil.com
          </button>
        </form>
      </div>
    </div>
  );
}

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TourModal({ isOpen, onClose }: TourModalProps) {
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [division, setDivision] = useState<string>(TOUR_DIVISIONS[0]);
  const [notes, setNotes] = useState('');
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setMailtoHref(null);
      setCopied(false);
      setError(null);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedName = parentName.trim();
  const trimmedEmail = parentEmail.trim();
  const trimmedPhone = phone.trim();
  const trimmedNotes = notes.trim();

  const emailSubject = `Campus Tour & Admission Inquiry — ${trimmedName || 'Parent'} (${division})`;
  const emailBody = [
    'Hello Kingsphil Admissions Office,',
    '',
    'I would like to request a campus tour / admission information:',
    `• Parent Full Name: ${trimmedName}`,
    `• Parent Email: ${trimmedEmail}`,
    trimmedPhone ? `• Phone Number: ${trimmedPhone}` : null,
    `• Academic Division: ${division}`,
    trimmedNotes ? `• Message: ${trimmedNotes}` : null,
    '',
    'Thank you and Merry Christmas!',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    const href = buildMailtoHref('info@kingsphil.com', emailSubject, emailBody);
    setMailtoHref(href);
    triggerMailto(href);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`To: info@kingsphil.com\nSubject: ${emailSubject}\n\n${emailBody}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-enter rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 border-gold shadow-2xl p-5 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto relative">
        <ModalLights />
        <header className="flex items-start justify-between gap-4 pb-3 sm:pb-4 pt-2 border-b border-light-outline-variant">
          <div>
            <h2
              id="tour-modal-title"
              className="font-headline text-title-lg sm:text-headline-md text-light-on-surface"
            >
              Book a Campus Tour
            </h2>
            <p className="font-mono text-mono-md text-light-secondary">
              info@kingsphil.com • Merry Christmas
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close campus tour form"
            className="w-9 h-9 rounded-full hover:bg-light-surface-container-low inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <form onSubmit={handleSubmit} className="py-4 sm:py-5 flex flex-col gap-3.5">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Parent Full Name
            </span>
            <input
              type="text"
              required
              value={parentName}
              onChange={(e) => {
                setParentName(e.target.value);
                setMailtoHref(null);
                setError(null);
              }}
              placeholder="Parent Full Name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Email Address
            </span>
            <input
              type="email"
              required
              value={parentEmail}
              onChange={(e) => {
                setParentEmail(e.target.value);
                setMailtoHref(null);
                setError(null);
              }}
              placeholder="parent@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Phone (Optional)
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setMailtoHref(null);
                }}
                placeholder="+234..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Division
              </span>
              <select
                value={division}
                onChange={(e) => {
                  setDivision(e.target.value);
                  setMailtoHref(null);
                }}
                className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              >
                {TOUR_DIVISIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Inquiry / Preferred Date (Optional)
            </span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setMailtoHref(null);
              }}
              placeholder="Share any questions or preferred visit date..."
              className="w-full px-3.5 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 resize-none"
            />
          </label>

          {error && (
            <div className="p-3 rounded-lg bg-light-surface-container border border-light-error text-light-error font-body text-body-md">
              {error}
            </div>
          )}

          {mailtoHref && (
            <div className="p-3.5 rounded-lg bg-light-secondary-container text-light-on-secondary-container font-body text-body-md flex flex-col gap-2">
              <div>
                Email draft opened for{' '}
                <span className="font-mono text-mono-md">info@kingsphil.com</span>! Send the draft
                in your mail app to submit your inquiry.
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    mail
                  </span>
                  <span>Open Mail App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-label-lg border border-gold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Send Inquiry to info@kingsphil.com
          </button>
        </form>
      </div>
    </div>
  );
}
