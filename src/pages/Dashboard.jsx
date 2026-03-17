import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, CreditCard } from 'lucide-react';

const monthlyData = [
  { name: 'Jan', amount: 4000 },
  { name: 'Feb', amount: 3000 },
  { name: 'Mar', amount: 2000 },
  { name: 'Apr', amount: 2780 },
  { name: 'May', amount: 1890 },
  { name: 'Jun', amount: 2390 },
];

const categoryData = [
  { name: 'Food', value: 400 },
  { name: 'Transport', value: 300 },
  { name: 'Housing', value: 300 },
  { name: 'Utilities', value: 200 },
];
const COLORS = ['#0ea5e9', '#6366f1', '#10b981', '#f59e0b'];

export default function Dashboard() {
  const cards = [
    { title: 'Total Expenses', amount: '$12,450', trend: '+12%', isPositive: false, icon: DollarSign, color: 'text-brand-500', bg: 'bg-brand-50 dark:bg-brand-500/10' },
    { title: 'Monthly Spend', amount: '$2,390', trend: '-5%', isPositive: true, icon: CreditCard, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
    { title: 'Top Category', amount: 'Food ($400)', trend: 'Stable', isPositive: true, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">Dashboard Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Welcome back! Here's your financial summary.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.color.replace('text-', 'from-').replace('500', '100')} dark:from-white/5 opacity-20 rounded-full blur-3xl -mr-10 -mt-10 transition-all group-hover:scale-150`}></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2 tracking-tight">{card.amount}</p>
              </div>
              <div className={`p-4 rounded-2xl ${card.bg}`}>
                <card.icon className={`w-7 h-7 ${card.color}`} />
              </div>
            </div>
            <div className="mt-4 flex items-center relative z-10">
              <span className={`text-sm font-medium ${card.isPositive ? 'text-emerald-500' : 'text-rose-500 flex items-center'}`}>
                {card.isPositive ? <TrendingDown className="w-4 h-4 mr-1 inline" /> : <TrendingUp className="w-4 h-4 mr-1 inline" />}
                {card.trend}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700/60 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Monthly Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" strokeOpacity={0.1} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#374151', opacity: 0.05}}
                  contentStyle={{backgroundColor: '#1f2937', borderRadius: '12px', border: 'none', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                  itemStyle={{color: '#fff'}}
                />
                <Bar dataKey="amount" fill="#0ea5e9" radius={[6, 6, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700/60 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Expenses by Category</h3>
          <div className="flex-1 min-h-[300px] w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={90}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{backgroundColor: '#1f2937', borderRadius: '12px', border: 'none', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                  itemStyle={{color: '#fff'}}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center metric */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-sm text-gray-500 dark:text-gray-400">Total</span>
              <span className="text-2xl font-bold text-gray-900 dark:text-white mt-1">$1,200</span>
            </div>
          </div>
          <div className="flex justify-center flex-wrap gap-4 mt-2">
            {categoryData.map((entry, index) => (
              <div key={index} className="flex items-center text-sm">
                <div className="w-3 h-3 rounded-full mr-2 shadow-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                <span className="text-gray-600 dark:text-gray-300 font-medium">{entry.name}</span>
                <span className="ml-2 text-gray-400 dark:text-gray-500">${entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
