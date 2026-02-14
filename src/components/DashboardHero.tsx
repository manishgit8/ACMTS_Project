import { Flame } from 'lucide-react';

export function DashboardHero() {
  const overallProgress = 75; // 75% mastery

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <div className="flex items-center justify-center gap-12">
        {/* Circular Progress Ring */}
        <div className="relative">
          <svg className="w-48 h-48 -rotate-90">
            {/* Background Circle */}
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="text-gray-100"
            />
            {/* Progress Circle */}
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="url(#gradient)"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 80}`}
              strokeDashoffset={`${2 * Math.PI * 80 * (1 - overallProgress / 100)}`}
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
          </svg>
          {/* Center Text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-semibold text-gray-900">{overallProgress}%</div>
              <div className="text-sm text-gray-500 mt-1">Complete</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-4">
          <div>
            <div className="text-sm text-gray-500 mb-1">Overall Mastery</div>
            <div className="text-3xl font-semibold text-gray-900">Proficient</div>
          </div>
          
          {/* Streak Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl">
            <Flame className="w-5 h-5 text-orange-500" />
            <span className="font-medium text-orange-700">5 days streak</span>
          </div>

          {/* Additional Stats */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <div className="text-2xl font-semibold text-gray-900">12</div>
              <div className="text-sm text-gray-500">Concepts Mastered</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">3</div>
              <div className="text-sm text-gray-500">Subjects Active</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
