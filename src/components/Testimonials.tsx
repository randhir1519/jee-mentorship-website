import { Section } from '@/components/ui/section';
import { Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: "Rohan Mehta",
      location: "Kota",
      text: "In 2 months my mock score improved from 112 to 176. The daily accountability changed everything."
    },
    {
      name: "Aarav Sharma",
      location: "Delhi",
      text: "For the first time someone analysed my mistakes instead of just giving more lectures."
    },
    {
      name: "Priya Verma",
      location: "Lucknow",
      text: "My son became disciplined. That alone made the difference."
    },
    {
      name: "Aditya Rao",
      location: "Hyderabad",
      text: "This mentorship feels like having a personal strategy team."
    }
  ];

  return (
    <Section className="bg-white/5">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Real Results. Real Students.</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-black/40 p-6 rounded-xl border border-white/5 relative">
            <Quote className="w-8 h-8 text-blue-500/20 mb-4" />
            <p className="text-gray-300 mb-6 min-h-[80px]">"{t.text}"</p>
            <div>
              <div className="font-bold text-white">{t.name}</div>
              <div className="text-sm text-gray-500">{t.location}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
