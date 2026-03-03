/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from '@/components/Hero';
import { Problem } from '@/components/Problem';
import { System } from '@/components/System';
import { DashboardPreview } from '@/components/DashboardPreview';
import { Testimonials } from '@/components/Testimonials';
import { Pricing } from '@/components/Pricing';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { LeadCaptureProvider } from '@/context/LeadCaptureContext';

export default function App() {
  return (
    <LeadCaptureProvider>
      <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
        <Hero />
        <Problem />
        <System />
        <DashboardPreview />
        <Testimonials />
        <Pricing />
        <CTA />
        <Footer />
      </main>
    </LeadCaptureProvider>
  );
}
