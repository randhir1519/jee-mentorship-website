import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { useLeadCapture } from '@/context/LeadCaptureContext';

export function Footer() {
  const { openLeadForm } = useLeadCapture();
  const nextBatchDate = new Date();
  nextBatchDate.setDate(nextBatchDate.getDate() + 5); // 5 days from now
  const dateString = nextBatchDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long' });

  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <Section className="py-0">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-block px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 font-mono mb-8">
            Only 60 Students Per Batch • Next Batch Closes On: {dateString}
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            You don't need more lectures.
            <br />
            You need direction, discipline, and daily accountability.
          </h2>
          
          <p className="text-xl text-gray-400 mb-10">
            If you're serious about JEE, apply now.
          </p>
          
          <Button size="lg" className="px-12 text-lg" onClick={() => openLeadForm('mentorship')}>Apply Now</Button>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <div>© {new Date().getFullYear()} JEE Mentorship. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </Section>
    </footer>
  );
}
