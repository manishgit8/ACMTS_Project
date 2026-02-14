import { User, Bell, Lock, Globe, Palette, Clock, Mail, Shield, LogOut } from 'lucide-react';

const settingsSections = [
  {
    title: 'Profile',
    icon: User,
    settings: [
      {
        label: 'Full Name',
        type: 'input',
        value: 'Manish',
        description: 'Your display name',
      },
      {
        label: 'Email Address',
        type: 'input',
        value: 'manish@example.com',
        description: 'Your email for notifications and login',
      },
      {
        label: 'Student ID',
        type: 'input',
        value: 'STU-2024-001',
        description: 'Your unique student identifier',
      },
    ],
  },
  {
    title: 'Notifications',
    icon: Bell,
    settings: [
      {
        label: 'Email Notifications',
        type: 'toggle',
        value: true,
        description: 'Receive progress updates via email',
      },
      {
        label: 'Quiz Reminders',
        type: 'toggle',
        value: true,
        description: 'Get reminded to take pending quizzes',
      },
      {
        label: 'Achievement Alerts',
        type: 'toggle',
        value: true,
        description: 'Celebrate your milestones',
      },
      {
        label: 'Weekly Summary',
        type: 'toggle',
        value: false,
        description: 'Receive a weekly progress report',
      },
    ],
  },
  {
    title: 'Learning Preferences',
    icon: Clock,
    settings: [
      {
        label: 'Daily Goal',
        type: 'select',
        value: '30 minutes',
        options: ['15 minutes', '30 minutes', '45 minutes', '60 minutes'],
        description: 'Your daily learning time target',
      },
      {
        label: 'Difficulty Level',
        type: 'select',
        value: 'Adaptive',
        options: ['Easy', 'Medium', 'Hard', 'Adaptive'],
        description: 'Default difficulty for new content',
      },
      {
        label: 'Study Reminders',
        type: 'toggle',
        value: true,
        description: 'Remind me to study at set times',
      },
    ],
  },
  {
    title: 'Appearance',
    icon: Palette,
    settings: [
      {
        label: 'Theme',
        type: 'select',
        value: 'Light',
        options: ['Light', 'Dark', 'System'],
        description: 'Choose your preferred theme',
      },
      {
        label: 'Colorblind Mode',
        type: 'toggle',
        value: false,
        description: 'Adjust colors for accessibility',
      },
    ],
  },
  {
    title: 'Privacy & Security',
    icon: Shield,
    settings: [
      {
        label: 'Profile Visibility',
        type: 'select',
        value: 'Private',
        options: ['Public', 'Friends Only', 'Private'],
        description: 'Who can see your progress',
      },
      {
        label: 'Data Sharing',
        type: 'toggle',
        value: false,
        description: 'Share anonymous data to improve the platform',
      },
    ],
  },
];

export function SettingsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account and preferences</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white">
            <User className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Manish</h2>
            <p className="text-gray-600">Student • Member since Jan 2024</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
          Change Profile Picture
        </button>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {settingsSections.map((section) => {
          const Icon = section.icon;
          
          return (
            <div key={section.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              {/* Section Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-700" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">{section.title}</h2>
              </div>

              {/* Settings Items */}
              <div className="space-y-5">
                {section.settings.map((setting, index) => (
                  <div key={index} className="flex items-start justify-between gap-4 pb-5 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="flex-1">
                      <label className="block font-medium text-gray-900 mb-1">
                        {setting.label}
                      </label>
                      <p className="text-sm text-gray-500">{setting.description}</p>
                    </div>
                    
                    <div className="flex-shrink-0">
                      {setting.type === 'toggle' && (
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={setting.value as boolean}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      )}
                      
                      {setting.type === 'input' && (
                        <input
                          type="text"
                          defaultValue={setting.value as string}
                          className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                        />
                      )}
                      
                      {setting.type === 'select' && (
                        <select
                          defaultValue={setting.value as string}
                          className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-48 bg-white"
                        >
                          {setting.options?.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex items-center gap-4">
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          Save Changes
        </button>
        <button className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
          Reset to Defaults
        </button>
      </div>

      {/* Danger Zone */}
      <div className="mt-8 bg-red-50 rounded-xl p-6 border border-red-200">
        <h3 className="font-semibold text-red-900 mb-2">Danger Zone</h3>
        <p className="text-sm text-red-700 mb-4">These actions cannot be undone</p>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors">
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
            <span>Delete Account</span>
          </button>
        </div>
      </div>
    </div>
  );
}
