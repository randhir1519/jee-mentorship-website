import { Section } from '@/components/ui/section';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Week 1', score: 112 },
  { name: 'Week 2', score: 125 },
  { name: 'Week 3', score: 138 },
  { name: 'Week 4', score: 145 },
  { name: 'Week 5', score: 158 },
  { name: 'Week 6', score: 176 },
];

export function DashboardPreview() {
  return (
    <Section className="bg-black">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="bg-[#111] border border-white/10 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-gray-400 text-sm uppercase tracking-wider">Mock Test Performance</h4>
                <div className="text-3xl font-bold mt-1">176 <span className="text-green-500 text-sm font-normal">▲ 57% improvement</span></div>
              </div>
              <div className="flex gap-2">
                <div className="px-3 py-1 bg-white/5 rounded text-xs text-gray-400">Physics</div>
                <div className="px-3 py-1 bg-white/5 rounded text-xs text-gray-400">Chemistry</div>
                <div className="px-3 py-1 bg-white/5 rounded text-xs text-gray-400">Maths</div>
              </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} domain={[0, 300]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
              <div>
                <div className="text-gray-500 text-xs mb-1">Accuracy</div>
                <div className="text-xl font-bold">84%</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs mb-1">Time/Ques</div>
                <div className="text-xl font-bold">2.4m</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs mb-1">Negative Marks</div>
                <div className="text-xl font-bold text-red-400">-12</div>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Your Preparation. <br/>Fully Tracked.</h2>
          <p className="text-gray-400 text-lg mb-8">
            Stop guessing where you stand. Our dashboard gives you a mirror to your preparation. We track every test, every mistake, and every hour of study.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Measurable Improvement</h4>
                <p className="text-gray-500">Coaching gives lectures. We give results you can see on a graph.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Weak Topic Heatmap</h4>
                <p className="text-gray-500">Identify exactly which chapters are dragging your score down.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
