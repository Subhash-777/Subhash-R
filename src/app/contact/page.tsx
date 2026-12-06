'use client';

import { useState } from 'react';
import { ContactSidebar } from '@/components/contact/ContactSidebar';
import { MessageForm } from '@/components/contact/MessageForm';
import { Mail, UserCheck } from 'lucide-react';

export default function ContactPage() {
  const [mobileTab, setMobileTab] = useState<'info' | 'form'>('info');

  return (
    <div className="flex-1 w-full h-full flex flex-col items-center justify-start lg:justify-center px-4 pt-2 pb-24 lg:py-4 overflow-y-auto">
      <div className="w-full max-w-[72rem] flex flex-col gap-4 lg:my-auto">

        {/* Mobile Tab Switcher (< lg) */}
        <div className="flex lg:hidden items-center justify-center p-1 bg-[var(--os-glass)] border border-[var(--os-glass-border)] rounded-full max-w-[400px] w-full mx-auto">
          <button
            onClick={() => setMobileTab('info')}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-full text-xs font-semibold transition-all"
            style={
              mobileTab === 'info'
                ? { backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }
                : { color: 'var(--os-muted)' }
            }
          >
            <UserCheck size={15} />
            <span>Direct Info</span>
          </button>

          <button
            onClick={() => setMobileTab('form')}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-full text-xs font-semibold transition-all"
            style={
              mobileTab === 'form'
                ? { backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }
                : { color: 'var(--os-muted)' }
            }
          >
            <Mail size={15} />
            <span>Send Message</span>
          </button>
        </div>

        {/* Layout container */}
        <div className="w-full flex flex-col lg:flex-row gap-6">
          {/* Contact Sidebar */}
          <div className={`${mobileTab === 'info' ? 'block' : 'hidden'} lg:block w-full lg:w-auto`}>
            <ContactSidebar />
          </div>

          {/* Message Form */}
          <div className={`${mobileTab === 'form' ? 'block' : 'hidden'} lg:block w-full flex-1`}>
            <MessageForm />
          </div>
        </div>

      </div>
    </div>
  );
}
