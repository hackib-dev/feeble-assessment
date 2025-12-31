'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-start pt-28  overflow-hidden">
      <div className="flex flex-col max-w-xl  mx-auto items-center justify-center text-center px-6 lg:px-8 relative z-1">
        <div className="inline-flex items-center gap-2 bg-white px-2 py-1 rounded-full">
          <Image
            src="/iMessage.png"
            alt="i-message"
            width={24}
            height={40}
            className="mx-auto"
            priority
          />
          <span className="text-sm font-medium text-feeble-primary">
            #1 iMessage Automation Tool
          </span>
        </div>

        <h1
          className="mt-4 text-4xl md:text-5xl font-bold text-feeble-text-primary leading-tight tracking-tight"
          style={{ lineHeight: '1.15' }}
        >
          <span className="text-feeble-primary">iMessage</span> Automation for Teams and AI
          Workflows.
        </h1>

        <p className="mt-4 text-sm max-w-xl mx-auto">
          Coup lets you, your team, or AI workflows send iMessages directly from your phone number,
          running securely on your Mac or Mac Mini.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-5">
          <Button variant="feebleprimary" className="w-full sm:w-auto font-medium">
            Get Started
          </Button>

          <Button variant="feebleoutline" className="w-full sm:w-auto font-medium group">
            <Image
              src="/apple.png"
              alt="Apple"
              width={18}
              height={22}
              className="flex-shrink-0"
              priority
            />
            <div className="w-px h-5 bg-feeble-accent-secondary mx-1" />
            Download the Mac app
          </Button>
        </div>
      </div>
    </section>
  );
}
