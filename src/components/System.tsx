import { Section } from '@/components/ui/section';
import { Calendar, CheckSquare, BarChart2, Search } from 'lucide-react';

export function System() {
  const steps = [
    {
      icon: Calendar,
      title: "Daily Task Scheduling",
      features: ["Personalized study plan shared before you wake up", "Time-blocked execution strategy"]
    },
    {
      icon: CheckSquare,
      title: "Daily 1:1 Accountability",
      features: ["Progress check", "Distraction control", "Discipline tracking"]
    },
    {
      icon: BarChart2,
      title: "Weekly JEE-Level Testing",
      features: ["Real exam pattern tests", "Rank comparison"]
    },
    {
      icon: Search,
      title: "Deep Performance Analysis",
      features: ["Mistake breakdown", "Weak topic mapping", "Improvement roadmap"]
    }
  ];

  return (
    <Section>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">The 4-Step Mentorship System</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A structured, system-driven approach designed to give you (and your parents) complete control over your preparation.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <div key={index} className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors group">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-500/30 transition-colors">
              <step.icon className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-4">{step.title}</h3>
            <ul className="space-y-3">
              {step.features.map((feature, idx) => (
                <li key={idx} className="text-gray-400 text-sm flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mt-1.5 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
