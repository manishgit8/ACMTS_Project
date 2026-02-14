import { Calculator, Beaker, BookOpen, ChevronRight, Clock, Trophy, TrendingUp } from 'lucide-react';

const subjects = [
  {
    id: 1,
    name: 'Mathematics',
    icon: Calculator,
    color: 'blue',
    totalConcepts: 24,
    masteredConcepts: 12,
    progress: 82,
    timeSpent: '18h 32m',
    streak: 5,
    recentActivity: [
      { concept: 'Linear Equations', date: '2 days ago', score: 85 },
      { concept: 'Quadratic Functions', date: '1 day ago', score: 65 },
      { concept: 'Polynomial Division', date: '3 days ago', score: 78 },
    ],
  },
  {
    id: 2,
    name: 'Science',
    icon: Beaker,
    color: 'green',
    totalConcepts: 20,
    masteredConcepts: 8,
    progress: 68,
    timeSpent: '12h 45m',
    streak: 3,
    recentActivity: [
      { concept: 'Cell Structure', date: '1 day ago', score: 72 },
      { concept: 'Photosynthesis', date: '2 days ago', score: 88 },
      { concept: 'Chemical Reactions', date: '4 days ago', score: 65 },
    ],
  },
  {
    id: 3,
    name: 'English',
    icon: BookOpen,
    color: 'purple',
    totalConcepts: 18,
    masteredConcepts: 10,
    progress: 76,
    timeSpent: '15h 20m',
    streak: 7,
    recentActivity: [
      { concept: 'Metaphors & Similes', date: '1 day ago', score: 90 },
      { concept: 'Essay Structure', date: '2 days ago', score: 82 },
      { concept: 'Grammar Rules', date: '3 days ago', score: 75 },
    ],
  },
];

const colorClasses = {
  blue: {
    bg: 'from-blue-50 to-blue-100',
    text: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-700',
  },
  green: {
    bg: 'from-green-50 to-green-100',
    text: 'text-green-600',
    badge: 'bg-green-100 text-green-700',
  },
  purple: {
    bg: 'from-purple-50 to-purple-100',
    text: 'text-purple-600',
    badge: 'bg-purple-100 text-purple-700',
  },
};

export function SubjectsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Your Subjects</h1>
        <p className="text-gray-600">Track your progress across all subjects</p>
      </div>

      <div className="space-y-6">
        {subjects.map((subject) => {
          const Icon = subject.icon;
          const colors = colorClasses[subject.color as keyof typeof colorClasses];
          
          return (
            <div
              key={subject.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${colors.bg} flex items-center justify-center`}>
                    <Icon className={`w-8 h-8 ${colors.text}`} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">{subject.name}</h2>
                    <p className="text-gray-600 mt-1">
                      {subject.masteredConcepts} of {subject.totalConcepts} concepts mastered
                    </p>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                  <span>View All</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">Progress</span>
                  </div>
                  <div className="text-2xl font-semibold text-gray-900">{subject.progress}%</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Time Spent</span>
                  </div>
                  <div className="text-2xl font-semibold text-gray-900">{subject.timeSpent}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <Trophy className="w-4 h-4" />
                    <span className="text-sm">Mastered</span>
                  </div>
                  <div className="text-2xl font-semibold text-gray-900">{subject.masteredConcepts}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <span className="text-sm">🔥 Streak</span>
                  </div>
                  <div className="text-2xl font-semibold text-gray-900">{subject.streak} days</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Overall Progress</span>
                  <span className="text-sm font-medium text-gray-900">{subject.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${colors.badge}`}
                    style={{ width: `${subject.progress}%` }}
                  />
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Recent Activity</h3>
                <div className="space-y-2">
                  {subject.recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{activity.concept}</div>
                        <div className="text-sm text-gray-500">{activity.date}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          activity.score >= 80 ? 'bg-green-100 text-green-700' :
                          activity.score >= 60 ? 'bg-yellow-100 text-yellow-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {activity.score}%
                        </span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
