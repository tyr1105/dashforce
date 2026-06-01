import { useState } from 'react'
import { User, Bell, Palette, Save } from 'lucide-react'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [name, setName] = useState('Alex Rivera')
  const [email, setEmail] = useState('alex.rivera@example.com')
  const [bio, setBio] = useState('Full-stack developer and SaaS founder. Building the future of web.')
  const [saved, setSaved] = useState(false)

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    marketing: false,
    updates: true,
    security: true,
    weekly: false,
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-dark-100)] light:text-gray-900">Settings</h1>
        <p className="text-sm text-[var(--color-dark-400)] light:text-gray-500 mt-1">Manage your account preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tabs */}
        <div className="lg:w-56 flex-shrink-0">
          <div className="glass rounded-xl p-2 space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'gradient-bg text-white shadow-lg shadow-accent-500/20'
                    : 'text-[var(--color-dark-300)] light:text-gray-500 hover:text-[var(--color-dark-100)] light:hover:text-gray-700 hover:bg-[var(--color-dark-700)] light:hover:bg-gray-100'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="glass rounded-xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-[var(--color-dark-100)] light:text-gray-900">Profile Information</h3>
              
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl gradient-bg flex items-center justify-center text-white text-xl font-bold">
                  AR
                </div>
                <div>
                  <button className="px-4 py-2 rounded-lg text-sm font-medium gradient-bg text-white transition-all hover:opacity-90">
                    Change Avatar
                  </button>
                  <p className="text-xs text-[var(--color-dark-400)] light:text-gray-500 mt-1">
                    JPG, PNG or GIF. Max 2MB.
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-dark-200)] light:text-gray-700 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg text-sm
                      bg-[var(--color-dark-800)] light:bg-gray-50
                      border border-[var(--color-dark-600)] light:border-gray-200
                      text-[var(--color-dark-100)] light:text-gray-900
                      placeholder:text-[var(--color-dark-400)] light:placeholder:text-gray-400
                      focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/30
                      transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-dark-200)] light:text-gray-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg text-sm
                      bg-[var(--color-dark-800)] light:bg-gray-50
                      border border-[var(--color-dark-600)] light:border-gray-200
                      text-[var(--color-dark-100)] light:text-gray-900
                      focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/30
                      transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-dark-200)] light:text-gray-700 mb-1.5">Bio</label>
                <textarea
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg text-sm
                    bg-[var(--color-dark-800)] light:bg-gray-50
                    border border-[var(--color-dark-600)] light:border-gray-200
                    text-[var(--color-dark-100)] light:text-gray-900
                    focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/30
                    transition-all resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--color-dark-700)] light:border-gray-200">
                {saved && (
                  <span className="text-sm text-emerald-400 animate-fade-in">Settings saved!</span>
                )}
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium gradient-bg text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 transition-all"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="glass rounded-xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-[var(--color-dark-100)] light:text-gray-900">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { key: 'email' as const, label: 'Email Notifications', desc: 'Receive email notifications for important updates' },
                  { key: 'push' as const, label: 'Push Notifications', desc: 'Receive push notifications in your browser' },
                  { key: 'marketing' as const, label: 'Marketing Emails', desc: 'Receive tips, product updates, and offers' },
                  { key: 'updates' as const, label: 'Product Updates', desc: 'Get notified about new features and improvements' },
                  { key: 'security' as const, label: 'Security Alerts', desc: 'Receive alerts about unusual activity on your account' },
                  { key: 'weekly' as const, label: 'Weekly Digest', desc: 'Get a weekly summary of your dashboard activity' },
                ].map(item => (
                  <div key={item.key} className="flex items-center justify-between py-3 border-b border-[var(--color-dark-700)] light:border-gray-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-[var(--color-dark-100)] light:text-gray-900">{item.label}</p>
                      <p className="text-xs text-[var(--color-dark-400)] light:text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                      className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
                        notifications[item.key] ? 'bg-accent-500' : 'bg-[var(--color-dark-600)] light:bg-gray-300'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 shadow-sm ${
                          notifications[item.key] ? 'left-6' : 'left-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="glass rounded-xl p-6 space-y-6">
              <h3 className="text-lg font-semibold text-[var(--color-dark-100)] light:text-gray-900">Appearance</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-[var(--color-dark-100)] light:text-gray-900 mb-3">Theme</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl border-2 border-accent-500 bg-accent-500/5 cursor-pointer">
                      <div className="w-full h-20 rounded-lg bg-[#0a0a0f] mb-3 flex items-center justify-center">
                        <span className="text-xs text-gray-400">Dark Mode</span>
                      </div>
                      <p className="text-sm font-medium text-[var(--color-dark-100)] light:text-gray-900 text-center">Dark</p>
                    </div>
                    <div className="p-4 rounded-xl border-2 border-[var(--color-dark-600)] light:border-gray-200 cursor-pointer hover:border-accent-500/40 transition-colors">
                      <div className="w-full h-20 rounded-lg bg-white mb-3 flex items-center justify-center border border-gray-200">
                        <span className="text-xs text-gray-400">Light Mode</span>
                      </div>
                      <p className="text-sm font-medium text-[var(--color-dark-100)] light:text-gray-900 text-center">Light</p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--color-dark-100)] light:text-gray-900 mb-3">Accent Color</p>
                  <div className="flex gap-3">
                    {['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#22c55e', '#3b82f6'].map(color => (
                      <button
                        key={color}
                        className={`w-10 h-10 rounded-xl transition-all hover:scale-110 ${
                          color === '#6366f1' ? 'ring-2 ring-offset-2 ring-offset-[var(--color-dark-900)] ring-accent-500' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
