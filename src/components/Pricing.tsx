import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useLeadCapture } from '@/context/LeadCaptureContext';

export function Pricing() {
  const { openLeadForm } = useLeadCapture();

  const plans = [
    {
      duration: "3 Months",
      price: "₹9,999",
      features: ["Daily 1:1 Mentorship", "Weekly Tests", "Tracking Dashboard", "Personal Study Plan"]
    },
    {
      duration: "6 Months",
      price: "₹17,999",
      features: ["Everything in 3 Months", "Advanced Rank Strategy", "Priority Doubt Support", "Parent Weekly Calls"],
      popular: true
    },
    {
      duration: "12 Months",
      price: "₹29,999",
      features: ["Full Preparation Control", "Priority Mentor Access", "Unlimited Tests", "Exam Day Strategy"]
    }
  ];

  return (
    <Section>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Mentorship Plans</h2>
        <p className="text-gray-400">Limited seats per batch to maintain personal attention.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, i) => (
          <div 
            key={i} 
            className={`relative p-8 rounded-2xl border ${plan.popular ? 'bg-white/5 border-blue-500 ring-1 ring-blue-500' : 'bg-black border-white/10'} flex flex-col`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Most Recommended
              </div>
            )}
            <div className="mb-8">
              <h3 className="text-xl font-medium text-gray-400 mb-2">{plan.duration} Program</h3>
              <div className="text-4xl font-bold text-white">{plan.price}</div>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-blue-500 shrink-0" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Button 
              className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : ''}`}
              onClick={() => openLeadForm('mentorship')}
            >
              Apply for Mentorship
            </Button>
          </div>
        ))}
      </div>
    </Section>
  );
}
