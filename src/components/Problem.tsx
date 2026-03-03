import { Section } from '@/components/ui/section';
import { XCircle } from 'lucide-react';

export function Problem() {
  const painPoints = [
    "Studying 6–8 hours but no clear direction",
    "Giving mock tests but score not improving",
    "Silly mistakes reducing percentile",
    "No weekly performance analysis",
    "No one checking daily discipline",
    "Watching lectures but no execution system"
  ];

  return (
    <Section className="bg-white/5 border-y border-white/5">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Most JEE Aspirants Stay Stuck</h2>
          <p className="text-gray-400 text-lg mb-8">
            You have the potential, but the system is broken. You don't need more content; you are drowning in it.
          </p>
          <div className="space-y-4">
            {painPoints.map((point, index) => (
              <div key={index} className="flex items-start gap-3">
                <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                <span className="text-gray-300 text-lg">{point}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-orange-500/10 blur-3xl rounded-full" />
          <div className="relative bg-black/40 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
            <blockquote className="text-2xl font-display font-medium leading-relaxed text-center">
              "JEE is not cleared by more content.
              <br />
              It is cleared by <span className="text-white border-b-2 border-blue-500">structure</span> + <span className="text-white border-b-2 border-blue-500">accountability</span>."
            </blockquote>
          </div>
        </div>
      </div>
    </Section>
  );
}
