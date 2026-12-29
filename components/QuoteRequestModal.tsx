'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from './LanguageProvider';
import { trackEvent } from '@/lib/analytics';

type QuoteRequestModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function QuoteRequestModal({ isOpen, onClose }: QuoteRequestModalProps) {
  const { t, lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (submitting) return;
    setSubmitted(false);
    setError(false);
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(false);
    trackEvent('generate_lead', { method: 'hero_quote_form' });

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, lang }),
      });

      if (!response.ok) throw new Error('Failed to send quote request');
      setSubmitted(true);
      form.reset();
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay active quote-modal-overlay" onMouseDown={handleClose}>
      <div
        className="quote-modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-request-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={handleClose} aria-label={t('quote.close')}>
          &times;
        </button>
        {!submitted ? (
          <>
            <div className="section-label">{t('modal.requestQuote')}</div>
            <h2 id="quote-request-title">{t('quote.title')}</h2>
            <p>{t('quote.subtitle')}</p>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  required
                  autoFocus
                  placeholder={t('quote.namePlaceholder')}
                  aria-label={t('quote.nameLabel')}
                />
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder={t('quote.phonePlaceholder')}
                  aria-label={t('quote.phoneLabel')}
                />
              </div>
              <input type="hidden" name="source" value="hero_quote" />
              {error && <p className="quote-form-error" role="alert">{t('quote.error')}</p>}
              <button type="submit" className="btn btn-primary form-submit" disabled={submitting}>
                {submitting ? t('contact.sending') : t('quote.submit')}
              </button>
            </form>
          </>
        ) : (
          <div className="quote-success" role="status">
            <div className="quote-success-icon">&#10003;</div>
            <h2>{t('quote.success')}</h2>
            <p>{t('quote.successMsg')}</p>
            <button type="button" className="btn btn-primary form-submit" onClick={handleClose}>
              {t('quote.close')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
