import { Calculator, Beaker, BookOpen, ChevronRight } from 'lucide-react';

const subjects = [
  {
    id: 1,
    name: 'Mathematics',
    icon: Calculator,
    progress: 82,
    levels: {
      mastered: 40,    // Green
      proficient: 30,  // Light green/teal
      developing: 20,  // Yellow
      beginning: 10,   // Orange
    },
  },
  {
    id: 2,
    name: 'Science',
    icon: Beaker,
    progress: 68,
    levels: {
      mastered: 25,
      proficient: 35,
      developing: 25,
      beginning: 15,
    },
  },
  {
    id: 3,
    name: 'English',
    icon: BookOpen,
    progress: 76,
    levels: {
      mastered: 35,
      proficient: 30,
      developing: 25,
      beginning: 10,
    },
  },
];

export function SubjectCards() {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Subjects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subjects.map((subject) => {
          const Icon = subject.icon;
          return (
            <div
              key={subject.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{subject.name}</h3>
                  </div>
                </div>
                <div className="text-2xl font-semibold text-gray-900">{subject.progress}%</div>
              </div>

              {/* Multi-level Progress Bar */}
              <div className="mb-4">
                <div className="flex h-3 rounded-full overflow-hidden bg-gray-100">
                  <div
                    className="bg-green-500"
                    style={{ width: `${subject.levels.mastered}%` }}
                    title="Mastered"
                  />
                  <div
                    className="bg-emerald-400"
                    style={{ width: `${subject.levels.proficient}%` }}
                    title="Proficient"
                  />
                  <div
                    className="bg-yellow-400"
                    style={{ width: `${subject.levels.developing}%` }}
                    title="Developing"
                  />
                  <div
                    className="bg-orange-400"
                    style={{ width: `${subject.levels.beginning}%` }}
                    title="Beginning"
                  />
                </div>
              </div>

              {/* Legend */}
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span>Mastered</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span>Proficient</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span>Developing</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-orange-400" />
                  <span>Beginning</span>
                </div>
              </div>

              {/* View Button */}
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-gray-700">
                <span>View</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}