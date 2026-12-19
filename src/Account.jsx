
import './Account.css'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import AppsMenu from './components/AppsMenu'
import AccountMenu from './components/AccountMenu'

const defaultProfile = {
  name: 'KOOGLE User',
  email: 'user@koogle.com',
  phone: '',
  birthday: '',
  location: ''
}

const sections = [
  { id: 'overview', label: 'Overview', icon: 'dashboard' },
  { id: 'personal', label: 'Personal information', icon: 'person' },
  { id: 'security', label: 'Security', icon: 'shield' },
  { id: 'privacy', label: 'Data & privacy', icon: 'lock' },
  { id: 'sharing', label: 'People & sharing', icon: 'groups' },
  { id: 'connected', label: 'Connected apps', icon: 'apps' },
  { id: 'settings', label: 'Preferences', icon: 'settings' }
]

function Account() {
  const location = useLocation()
  const navigate = useNavigate()

  const querySection = new URLSearchParams(location.search).get('section')

  const [activeSection, setActiveSection] = useState(
    sections.some(section => section.id === querySection)
      ? querySection
      : 'overview'
  )

  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('koogleAccountProfile')
      return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile
    } catch {
      return defaultProfile
    }
  })

  const [editingProfile, setEditingProfile] = useState(false)

  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem('koogleAccountPreferences')
      return saved
        ? JSON.parse(saved)
        : {
            searchHistory: true,
            personalizedContent: true,
            profileVisibility: false,
            notifications: true
          }
    } catch {
      return {
        searchHistory: true,
        personalizedContent: true,
        profileVisibility: false,
        notifications: true
      }
    }
  })

  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem('koogleAccountProfile', JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    localStorage.setItem(
      'koogleAccountPreferences',
      JSON.stringify(preferences)
    )
  }, [preferences])

  useEffect(() => {
    const requestedSection = new URLSearchParams(location.search).get('section')

    if (sections.some(section => section.id === requestedSection)) {
      setActiveSection(requestedSection)
    }
  }, [location.search])

  function changeSection(section) {
    setActiveSection(section)
    navigate(`/account?section=${section}`, { replace: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function showMessage(message) {
    setToast(message)
    window.setTimeout(() => setToast(''), 2500)
  }

  function updateProfile(event) {
    event.preventDefault()
    setEditingProfile(false)
    showMessage('Personal information saved')
  }

  function togglePreference(key) {
    setPreferences(previous => ({
      ...previous,
      [key]: !previous[key]
    }))
  }

  const activeTitle =
    sections.find(section => section.id === activeSection)?.label || 'Overview'

  return (
    <div className="account-page">

      {/* Header */}
      <header className="account-header">
        <div className="account-header-left">
          <button
            className="account-back-button"
            onClick={() => navigate('/')}
            title="Back to Search"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>

          <div className="account-brand">
            <span className="account-logo-blue">K</span>
            <span>OOGLE</span>
            <span className="account-brand-divider">Account</span>
          </div>
        </div>

        <div className="account-header-actions">
          <button
            className="account-help-button"
            onClick={() => showMessage('KOOGLE Account Help')}
            title="Help"
          >
            <span className="material-symbols-outlined">help_outline</span>
          </button>

          <div className="account-app-menu">
            <AppsMenu />
          </div>

          <AccountMenu />
        </div>
      </header>

      <div className="account-layout">

        {/* Sidebar */}
        <aside className="account-sidebar">
          <div className="account-sidebar-title">
            <h2>Account</h2>
            <p>Manage your KOOGLE account</p>
          </div>

          <nav className="account-navigation">
            {sections.map(section => (
              <button
                key={section.id}
                className={
                  activeSection === section.id
                    ? 'account-nav-item active'
                    : 'account-nav-item'
                }
                onClick={() => changeSection(section.id)}
              >
                <span className="material-symbols-outlined">
                  {section.icon}
                </span>
                <span>{section.label}</span>
              </button>
            ))}
          </nav>

          <div className="account-sidebar-footer">
            <span className="material-symbols-outlined">info</span>
            <p>Manage your information and preferences across KOOGLE services.</p>
          </div>
        </aside>

        {/* Main content */}
        <main className="account-main">

          <div className="account-page-heading">
            <div>
              <p className="account-breadcrumb">KOOGLE Account</p>
              <h1>{activeTitle}</h1>
            </div>
          </div>

          {/* Overview */}
          {activeSection === 'overview' && (
            <>
              <section className="account-welcome-card">
                <div className="account-welcome-content">
                  <p className="account-eyebrow">YOUR ACCOUNT, YOUR CONTROL</p>
                  <h2>Welcome to your KOOGLE Account</h2>
                  <p>
                    Manage your personal information, privacy, security
                    and how you use KOOGLE services.
                  </p>

                  <button
                    className="account-primary-button"
                    onClick={() => changeSection('personal')}
                  >
                    Manage personal information
                  </button>
                </div>

                <div className="account-welcome-art">
                  <span className="material-symbols-outlined">manage_accounts</span>
                </div>
              </section>

              <section className="account-profile-summary">
                <div className="account-large-avatar">
                  {profile.name.charAt(0).toUpperCase()}
                </div>

                <div className="account-profile-details">
                  <h2>{profile.name}</h2>
                  <p>{profile.email}</p>
                  <span>KOOGLE Account</span>
                </div>

                <button
                  className="account-outline-button"
                  onClick={() => changeSection('personal')}
                >
                  Edit profile
                </button>
              </section>

              <h2 className="account-section-heading">Account management</h2>

              <div className="account-card-grid">

                <button
                  className="account-feature-card"
                  onClick={() => changeSection('security')}
                >
                  <span className="account-feature-icon blue">
                    <span className="material-symbols-outlined">shield</span>
                  </span>
                  <h3>Security</h3>
                  <p>Manage your account security and sign-in preferences.</p>
                  <span className="account-card-link">Review security</span>
                </button>

                <button
                  className="account-feature-card"
                  onClick={() => changeSection('privacy')}
                >
                  <span className="account-feature-icon green">
                    <span className="material-symbols-outlined">lock</span>
                  </span>
                  <h3>Data & privacy</h3>
                  <p>Control your activity and personalisation preferences.</p>
                  <span className="account-card-link">Manage privacy</span>
                </button>

                <button
                  className="account-feature-card"
                  onClick={() => changeSection('personal')}
                >
                  <span className="account-feature-icon yellow">
                    <span className="material-symbols-outlined">person</span>
                  </span>
                  <h3>Personal information</h3>
                  <p>Update your name and contact information.</p>
                  <span className="account-card-link">View information</span>
                </button>

                <button
                  className="account-feature-card"
                  onClick={() => changeSection('connected')}
                >
                  <span className="account-feature-icon purple">
                    <span className="material-symbols-outlined">apps</span>
                  </span>
                  <h3>Connected apps</h3>
                  <p>Explore the services available in KOOGLE.</p>
                  <span className="account-card-link">View connected apps</span>
                </button>

              </div>
            </>
          )}

          {/* Personal Information */}
          {activeSection === 'personal' && (
            <section className="account-content-card">
              <div className="account-card-heading">
                <div>
                  <h2>Personal information</h2>
                  <p>Manage the information associated with your account.</p>
                </div>

                <button
                  className="account-outline-button"
                  onClick={() => setEditingProfile(!editingProfile)}
                >
                  {editingProfile ? 'Cancel' : 'Edit'}
                </button>
              </div>

              <div className="account-personal-avatar">
                <div className="account-large-avatar">
                  {profile.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3>{profile.name}</h3>
                  <p>Your KOOGLE profile</p>
                </div>
              </div>

              {editingProfile ? (
                <form className="account-profile-form" onSubmit={updateProfile}>
                  <label>
                    Name
                    <input
                      value={profile.name}
                      onChange={event =>
                        setProfile({ ...profile, name: event.target.value })
                      }
                      required
                    />
                  </label>

                  <label>
                    Email address
                    <input
                      type="email"
                      value={profile.email}
                      onChange={event =>
                        setProfile({ ...profile, email: event.target.value })
                      }
                      required
                    />
                  </label>

                  <label>
                    Phone number
                    <input
                      value={profile.phone}
                      onChange={event =>
                        setProfile({ ...profile, phone: event.target.value })
                      }
                      placeholder="Add phone number"
                    />
                  </label>

                  <label>
                    Birthday
                    <input
                      type="date"
                      value={profile.birthday}
                      onChange={event =>
                        setProfile({ ...profile, birthday: event.target.value })
                      }
                    />
                  </label>

                  <label>
                    Location
                    <input
                      value={profile.location}
                      onChange={event =>
                        setProfile({ ...profile, location: event.target.value })
                      }
                      placeholder="Add location"
                    />
                  </label>

                  <button className="account-primary-button" type="submit">
                    Save changes
                  </button>
                </form>
              ) : (
                <div className="account-information-list">
                  <div>
                    <span>Name</span>
                    <strong>{profile.name}</strong>
                  </div>
                  <div>
                    <span>Email address</span>
                    <strong>{profile.email}</strong>
                  </div>
                  <div>
                    <span>Phone number</span>
                    <strong>{profile.phone || 'Not added'}</strong>
                  </div>
                  <div>
                    <span>Birthday</span>
                    <strong>{profile.birthday || 'Not added'}</strong>
                  </div>
                  <div>
                    <span>Location</span>
                    <strong>{profile.location || 'Not added'}</strong>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Security */}
          {activeSection === 'security' && (
            <section className="account-content-card">
              <h2>Security</h2>
              <p className="account-description">
                Manage how your KOOGLE account is protected.
              </p>

              <div className="account-security-notice">
                <span className="material-symbols-outlined">verified_user</span>
                <div>
                  <h3>Security overview</h3>
                  <p>
                    These are demonstration settings. Real sign-in
                    protection will be added with the backend.
                  </p>
                </div>
              </div>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">key</span>
                </div>
                <div className="account-setting-text">
                  <h3>Password</h3>
                  <p>Password management will be available after backend integration.</p>
                </div>
                <span className="account-status-label">Coming soon</span>
              </div>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">phonelink_lock</span>
                </div>
                <div className="account-setting-text">
                  <h3>Two-step verification</h3>
                  <p>Add another layer of protection to your sign-in.</p>
                </div>
                <span className="account-status-label">Coming soon</span>
              </div>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">devices</span>
                </div>
                <div className="account-setting-text">
                  <h3>Your devices</h3>
                  <p>View devices connected to your account.</p>
                </div>
                <span className="account-status-label">Coming soon</span>
              </div>
            </section>
          )}

          {/* Privacy */}
          {activeSection === 'privacy' && (
            <section className="account-content-card">
              <h2>Data & privacy</h2>
              <p className="account-description">
                Choose how your KOOGLE experience uses your preferences.
              </p>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">history</span>
                </div>
                <div className="account-setting-text">
                  <h3>Search history</h3>
                  <p>Allow KOOGLE to save your search activity.</p>
                </div>
                <button
                  className={preferences.searchHistory ? 'account-toggle on' : 'account-toggle'}
                  onClick={() => togglePreference('searchHistory')}
                  aria-label="Toggle search history"
                  aria-pressed={preferences.searchHistory}
                >
                  <span />
                </button>
              </div>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">auto_awesome</span>
                </div>
                <div className="account-setting-text">
                  <h3>Personalized content</h3>
                  <p>Use your preferences to personalize KOOGLE content.</p>
                </div>
                <button
                  className={preferences.personalizedContent ? 'account-toggle on' : 'account-toggle'}
                  onClick={() => togglePreference('personalizedContent')}
                  aria-label="Toggle personalized content"
                  aria-pressed={preferences.personalizedContent}
                >
                  <span />
                </button>
              </div>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">download</span>
                </div>
                <div className="account-setting-text">
                  <h3>Download your data</h3>
                  <p>Data export will be available after backend integration.</p>
                </div>
                <span className="account-status-label">Coming soon</span>
              </div>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">delete</span>
                </div>
                <div className="account-setting-text">
                  <h3>Delete account data</h3>
                  <p>Account data management will be available later.</p>
                </div>
                <span className="account-status-label">Coming soon</span>
              </div>
            </section>
          )}

          {/* People and sharing */}
          {activeSection === 'sharing' && (
            <section className="account-content-card">
              <h2>People & sharing</h2>
              <p className="account-description">
                Manage how your profile and information are shared.
              </p>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">visibility</span>
                </div>
                <div className="account-setting-text">
                  <h3>Profile visibility</h3>
                  <p>Choose whether your profile is visible to other users.</p>
                </div>
                <button
                  className={preferences.profileVisibility ? 'account-toggle on' : 'account-toggle'}
                  onClick={() => togglePreference('profileVisibility')}
                  aria-label="Toggle profile visibility"
                  aria-pressed={preferences.profileVisibility}
                >
                  <span />
                </button>
              </div>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">contacts</span>
                </div>
                <div className="account-setting-text">
                  <h3>Contacts</h3>
                  <p>Contact management will be available in a future update.</p>
                </div>
                <span className="account-status-label">Coming soon</span>
              </div>
            </section>
          )}

          {/* Connected apps */}
          {activeSection === 'connected' && (
            <section className="account-content-card">
              <h2>KOOGLE services</h2>
              <p className="account-description">
                Explore the services available through your KOOGLE account.
              </p>

              <div className="account-connected-grid">

                <button
                  className="account-connected-app"
                  onClick={() => navigate('/')}
                >
                  <span className="connected-app-icon search-icon">
                    <span className="material-symbols-outlined">search</span>
                  </span>
                  <h3>KOOGLE Search</h3>
                  <p>Search the web and explore information.</p>
                  <span>Open service →</span>
                </button>

                <button
                  className="account-connected-app"
                  onClick={() => navigate('/news')}
                >
                  <span className="connected-app-icon news-icon">
                    <span className="material-symbols-outlined">newspaper</span>
                  </span>
                  <h3>KOOGLE News</h3>
                  <p>Explore news and current stories.</p>
                  <span>Open service →</span>
                </button>

                <button
                  className="account-connected-app"
                  onClick={() => navigate('/search-console')}
                >
                  <span className="connected-app-icon console-icon">
                    <span className="material-symbols-outlined">monitoring</span>
                  </span>
                  <h3>KOOGLE Search Console</h3>
                  <p>Manage and understand your website presence.</p>
                  <span>Open service →</span>
                </button>

              </div>
            </section>
          )}

          {/* Preferences */}
          {activeSection === 'settings' && (
            <section className="account-content-card">
              <h2>Preferences</h2>
              <p className="account-description">
                Customize how KOOGLE communicates with you.
              </p>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">notifications</span>
                </div>
                <div className="account-setting-text">
                  <h3>Notifications</h3>
                  <p>Choose whether KOOGLE notifications are enabled.</p>
                </div>
                <button
                  className={preferences.notifications ? 'account-toggle on' : 'account-toggle'}
                  onClick={() => togglePreference('notifications')}
                  aria-label="Toggle notifications"
                  aria-pressed={preferences.notifications}
                >
                  <span />
                </button>
              </div>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">language</span>
                </div>
                <div className="account-setting-text">
                  <h3>Language</h3>
                  <p>Current language: English</p>
                </div>
                <span className="account-status-label">English</span>
              </div>

              <div className="account-setting-row">
                <div className="account-setting-icon">
                  <span className="material-symbols-outlined">palette</span>
                </div>
                <div className="account-setting-text">
                  <h3>Appearance</h3>
                  <p>Appearance settings can be added in a future update.</p>
                </div>
                <span className="account-status-label">Coming soon</span>
              </div>
            </section>
          )}

          <footer className="account-page-footer">
            <span>KOOGLE Account</span>
            <span>Privacy</span>
            <span>Terms</span>
            <span>Help</span>
          </footer>

        </main>
      </div>

      {toast && (
        <div className="account-toast">
          <span className="material-symbols-outlined">check_circle</span>
          {toast}
        </div>
      )}

    </div>
  )
}

export default Account
