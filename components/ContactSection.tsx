'use client';

import { useState } from 'react';
import { useLanguage } from './LanguageProvider';

const faqKeys = [
  ['faq.company', 'faq.companyAnswer'],
  ['faq.moq', 'faq.moqAnswer'],
  ['faq.brand', 'faq.brandAnswer'],
  ['faq.quality', 'faq.qualityAnswer'],
  ['faq.delivery', 'faq.deliveryAnswer'],
  ['faq.payment', 'faq.paymentAnswer'],
] as const;

export default function ContactSection() {
  const { t, lang } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="contact">
      <div className="container">
        <div className="section-label fade-up">{t('contact.label')}</div>
        <h2 className="section-title fade-up stagger-1" style={{ marginBottom: '3rem' }}>{t('contact.title')}</h2>
        <div className="contact-grid">
          <div className="contact-info fade-up stagger-2">
            <p>{t('contact.subtitle')}</p>
            <div className="faq-list" aria-label={t('faq.ariaLabel')}>
              {faqKeys.map(([questionKey, answerKey], index) => (
                <div className={`faq-item ${openFaq === index ? 'open' : ''}`} key={questionKey}>
                  <button type="button" className="faq-question" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
                    <span>{t(questionKey)}</span><span className="faq-plus">+</span>
                  </button>
                  <div className="faq-answer"><p>{t(answerKey)}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
