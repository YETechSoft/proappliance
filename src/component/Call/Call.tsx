import React from 'react';
import './call.css';
import { BUSINESS_PHONE, BUSINESS_PHONE_LINK } from '@/lib/business';

export default function Call() {
  return (
    <div className="tel">
      <div className="tel-icons">
        <i className="bi bi-telephone"></i>
        <i className="bi bi-chat-dots"></i>
      </div>
      <div className="tel-content">
        <p className="tel-sub-title">Need help? Talk to an expert</p>
        <p className="tell-number">
          <a className="tel-link" href={BUSINESS_PHONE_LINK}>
            {BUSINESS_PHONE}
          </a>
        </p>
      </div>
    </div>
  );
}
