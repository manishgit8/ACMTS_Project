import { Calculator } from 'lucide-react';

const concepts = [
  {
    id: 1,
    name: 'Linear Equations',
    level: 'Proficient',
    levelColor: 'green',
    progress: 85,
    lastPracticed: '2 days ago',
  },
  {
    id: 2,
    name: 'Quadratic Functions',
    level: 'Developing',
    levelColor: 'yellow',
    progress: 65,
    lastPracticed: '1 day ago',
  },
  {
    id: 3,
    name: 'Polynomial Division',
    level: 'Proficient',
    levelColor: 'green',
    progress: 78,
    lastPracticed: '3 days ago',
  },
  {
    id: 4,
    name: 'Trigonometric Identities',
    level: 'Developing',
    levelColor: 'yellow',
    progress: 58,
    lastPracticed: '1 day ago',
  },
  {
    id: 5,
    name: 'Systems of Equations',
    level: 'Mastered',
    levelColor: 'emerald',
    progress: 95,
    lastPracticed: '5 days ago',
  },
];

const levelColors = {
  green: 'bg-green-100 text-green-700 border-green-200',
  yellow: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  emerald: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const progressColors = {
  green: 'bg-green-500',
  yellow: 'bg-yellow-400',
  emerald: 'bg-emerald-500',
};

export function ConceptList() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-blue-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">Mathematics</h2>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="divide-y divide-gray-100">
          {concepts.map((concept) => (
            <div
              key={concept.id}
              className="p-5 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between gap-4">
                {/* Left: Name and Badge */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium text-gray-900">{concept.name}</h3>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        levelColors[concept.levelColor as keyof typeof levelColors]
                      }`}
                    >
                      {concept.level}
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          progressColors[concept.levelColor as keyof typeof progressColors]
                        }`}
                        style={{ width: `${concept.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-600 w-12 text-right">
                      {concept.progress}%
                    </span>
                  </div>
                </div>

                {/* Right: Last Practiced */}
                <div className="text-sm text-gray-500 whitespace-nowrap">
                  Last: {concept.lastPracticed}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
