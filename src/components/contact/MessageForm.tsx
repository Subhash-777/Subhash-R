'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type FormState = 'idle' | 'sending' | 'success' | 'error';

const SUBJECTS = [
  'Job Opportunity',
  'Research Collaboration',
  'Project Inquiry',
  'Open Source Contribution',
  'General Question',
];

const TRUST_BADGES = [
  { icon: '🔒', label: '100% Privacy' },
  { icon: '⚡', label: 'Quick Response' },
  { icon: '💼', label: 'Open to Work' },
  { icon: '🌍', label: 'Global Collab' },
];

export function MessageForm() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formState, setFormState] = useState<FormState>('idle');

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim())  e.name    = 'Name is required';
    if (!form.email.trim()) e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.subject)      e.subject = 'Please select a subject';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setFormState('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setFormState('success');
      } else {
        setErrors({ _form: data.error || 'Something went wrong.' });
        setFormState('error');
      }
    } catch (err) {
      setErrors({ _form: 'Failed to connect to the server.' });
      setFormState('error');
    }
  };

  if (formState === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-full gap-4 text-center p-8"
      >
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
          <CheckCircle size={64} className="text-green-400" />
        </motion.div>
        <h3 className="text-xl font-bold text-white">{t('Message Sent!')}</h3>
        <p className="text-sm text-gray-400">{t("Thanks for reaching out. I'll get back to you within 24 hours.")}</p>
        <button
          onClick={() => { setFormState('idle'); setForm({ name: '', email: '', subject: '', message: '' }); }}
          className="text-xs hover:underline font-medium"
          style={{ color: 'var(--os-primary)' }}
        >
          {t('Send another message')}
        </button>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col p-6 sm:p-8 lg:p-9 glass-card rounded-3xl w-full flex-1 relative overflow-hidden">
      {/* Header */}
      <div className="mb-5 z-10">
        <h2 className="text-xl sm:text-2xl font-bold text-[var(--os-text)] mb-1.5">{t('Send a Message')}</h2>
        <p className="text-xs sm:text-sm text-[var(--os-muted)]">{t("Fill in the form below and I'll respond as soon as possible.")}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5 flex-1 z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className="text-xs font-medium text-[var(--os-muted)] pl-1">{t('Name')}</label>
            <input
              id="contact-name"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="John Doe"
              className={`glass-input rounded-xl px-4 py-3 ${errors.name ? 'border-red-500/50' : ''}`}
            />
            {errors.name && <span className="text-[10px] text-red-400 pl-1">{errors.name}</span>}
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className="text-xs font-medium text-[var(--os-muted)] pl-1">{t('Email')}</label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="john@example.com"
              className={`glass-input rounded-xl px-4 py-3 ${errors.email ? 'border-red-500/50' : ''}`}
            />
            {errors.email && <span className="text-[10px] text-red-400 pl-1">{errors.email}</span>}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-subject" className="text-xs font-medium text-[var(--os-muted)] pl-1">{t('Subject')}</label>
          <div className="relative">
            <select
              id="contact-subject"
              value={form.subject}
              onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
              className={`glass-input rounded-xl px-4 py-3 appearance-none cursor-pointer ${errors.subject ? 'border-red-500/50' : ''}`}
            >
              <option value="" disabled>{t('Select a topic...')}</option>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--os-muted)] text-xs">▼</div>
          </div>
          {errors.subject && <span className="text-[10px] text-red-400 pl-1">{errors.subject}</span>}
        </div>

        <div className="flex flex-col gap-1.5 flex-1 min-h-[120px]">
          <div className="flex justify-between items-end pl-1 pr-2">
            <label htmlFor="contact-message" className="text-xs font-medium text-[var(--os-muted)]">{t('Message')}</label>
            <span className="text-[10px] text-[var(--os-muted)] tabular-nums">{form.message.length} / 2000</span>
          </div>
          <textarea
            id="contact-message"
            value={form.message}
            onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
            placeholder="Tell me about your project, research, or just say hi..."
            maxLength={2000}
            className={`glass-input flex-1 min-h-[100px] rounded-xl px-4 py-3 resize-none ${errors.message ? 'border-red-500/50' : ''}`}
          />
          {errors.message && <span className="text-[10px] text-red-400 pl-1">{errors.message}</span>}
        </div>

        <div className="pt-1">
          {errors._form && (
            <div className="mb-3 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
              <AlertCircle size={16} />
              <span>{errors._form}</span>
            </div>
          )}
          <motion.button
            id="send-btn"
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={formState === 'sending'}
            className="w-full py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2.5 transition-all disabled:opacity-70 shadow-lg"
            style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
          >
            {formState === 'sending' ? (
              <>
                <span className="w-5 h-5 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                Sending message...
              </>
            ) : (
              <>
                <Send size={17} /> Send message
              </>
            )}
          </motion.button>
        </div>
      </form>
    </div>
  );
}
