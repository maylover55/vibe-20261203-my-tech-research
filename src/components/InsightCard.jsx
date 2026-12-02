import {
  TrendingUp,
  DollarSign,
  Globe,
  GitBranch,
  Shield,
  Sparkles,
  Users,
  Package,
} from 'lucide-react';

const ICONS = {
  market: Globe,
  competition: Users,
  pricing: DollarSign,
  ksic: GitBranch,
  ipc: Sparkles,
  trend: TrendingUp,
  supply: Package,
  growth: Shield,
};

export default function InsightCard({ category, title, content }) {
  const Icon = ICONS[category] || Sparkles;

  return (
    <div
      className="bg-white dark:bg-slate-900 rounded-xl shadow-md p-6 hover:shadow-xl
                 transition-all duration-200 border border-transparent dark:border-slate-800
                 border-l-4 border-l-primary dark:border-l-primary"
    >
      <div className="flex items-start gap-4">
        <div className="bg-primary/10 dark:bg-primary/20 p-3 rounded-lg shrink-0">
          <Icon className="w-6 h-6 text-primary" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-800 dark:text-slate-100 mb-2">
            {title}
          </h3>
          <div className="text-gray-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed break-words">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
}
