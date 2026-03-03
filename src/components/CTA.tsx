import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { useLeadCapture } from '@/context/LeadCaptureContext';

export function CTA() {
  const { openLeadForm } = useLeadCapture();

  return (
    <Section className="py-0">
      <div className="grid md:grid-cols-2 gap-4 md:gap-8">
        <div className="bg-blue-900/20 border border-blue-500/20 p-8 md:p-12 rounded-2xl text-center md:text-left">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Take Free JEE-Level Diagnostic Test</h3>
          <ul className="space-y-2 mb-8 text-gray-300">
            <li>• Get performance report</li>
            <li>• Identify weak topics</li>
            <li>• Get improvement strategy call</li>
          </ul>
          <Button variant="secondary" className="w-full md:w-auto" onClick={() => openLeadForm('test')}>Start Free Test</Button>
        </div>

        <div className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-2xl text-center md:text-left">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Book a Free 20-Minute Strategy Call</h3>
          <ul className="space-y-2 mb-8 text-gray-300">
            <li>• Preparation discussion</li>
            <li>• Weakness diagnosis</li>
            <li>• Roadmap planning</li>
          </ul>
          <Button variant="outline" className="w-full md:w-auto" onClick={() => openLeadForm('call')}>Book Free Session</Button>
        </div>
      </div>
    </Section>
  );
}
