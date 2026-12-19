
import './SearchConsole.css'
import { useEffect, useRef, useState } from 'react'
import AppsMenu from './components/AppsMenu'
import AccountMenu from './components/AccountMenu'

const platforms = [
  { name: 'Instagram', icon: '◎', className: 'instagram', placeholder: 'https://instagram.com/username' },
  { name: 'TikTok', icon: '♪', className: 'tiktok', placeholder: 'https://www.tiktok.com/@username' },
  { name: 'X', icon: '𝕏', className: 'x-platform', placeholder: 'https://x.com/username' },
  { name: 'YouTube', icon: '▶', className: 'youtube', placeholder: 'https://youtube.com/@channel' }
]

const navigation = [
  { name: 'Overview', icon: 'dashboard' },
  { name: 'Performance', icon: 'monitoring' },
  { name: 'URL inspection', icon: 'search' },
  { name: 'Pages', icon: 'article' },
  { name: 'Sitemaps', icon: 'account_tree' },
  { name: 'Experience', icon: 'speed' },
  { name: 'Links', icon: 'link' },
  { name: 'Settings', icon: 'settings' }
]

const demoPages = [
  { url: '/', status: 'Indexed', reason: 'Page is indexed', date: 'Today' },
  { url: '/about', status: 'Indexed', reason: 'Page is indexed', date: 'Yesterday' },
  { url: '/products', status: 'Indexed', reason: 'Page is indexed', date: '2 days ago' },
  { url: '/contact', status: 'Not indexed', reason: 'Discovered - currently not indexed', date: '3 days ago' },
  { url: '/blog', status: 'Not indexed', reason: 'Crawled - currently not indexed', date: '4 days ago' },
  { url: '/privacy', status: 'Indexed', reason: 'Page is indexed', date: '5 days ago' }
]

const chartValues = [35, 48, 42, 62, 54, 76, 66, 88, 72, 95, 82, 100]

function readStorage(key, fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    return saved ?? fallback
  } catch {
    return fallback
  }
}

function SearchConsole() {
  const [screen, setScreen] = useState('welcome')
  const [websites, setWebsites] = useState(() => readStorage('koogleWebsites', []))
  const [connections, setConnections] = useState(() => readStorage('kooglePlatformConnections', []))
  const [sitemaps, setSitemaps] = useState(() => readStorage('koogleSitemaps', []))
  const [selectedWebsite, setSelectedWebsite] = useState(
    () => localStorage.getItem('koogleSelectedWebsite') || ''
  )

  const [activeSection, setActiveSection] = useState('Overview')
  const [websiteInput, setWebsiteInput] = useState('')
  const [platformModal, setPlatformModal] = useState(null)
  const [platformInput, setPlatformInput] = useState('')
  const [verificationModal, setVerificationModal] = useState(false)
  const [propertyModal, setPropertyModal] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [inspectionInput, setInspectionInput] = useState('')
  const [inspectionResult, setInspectionResult] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const [performanceRange, setPerformanceRange] = useState('Last 3 months')
  const [pageFilter, setPageFilter] = useState('All')
  const [pageSearch, setPageSearch] = useState('')
  const [sitemapInput, setSitemapInput] = useState('')

  const helpRef = useRef(null)

  // Save frontend data in this browser.
  useEffect(() => {
    localStorage.setItem('koogleWebsites', JSON.stringify(websites))
  }, [websites])

  useEffect(() => {
    localStorage.setItem('kooglePlatformConnections', JSON.stringify(connections))
  }, [connections])

  useEffect(() => {
    localStorage.setItem('koogleSitemaps', JSON.stringify(sitemaps))
  }, [sitemaps])

  // Close the Help popup when clicking outside it.
  useEffect(() => {
    function handleOutsideClick(event) {
      if (helpRef.current && !helpRef.current.contains(event.target)) {
        setHelpOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(timer)
  }, [notice])

  function notify(message) {
    setNotice(message)
  }

  function normaliseUrl(value) {
    const entered = value.trim()
    if (!entered) return null

    try {
      const url = new URL(
        entered.includes('://') ? entered : `https://${entered}`
      )
      if (!['http:', 'https:'].includes(url.protocol)) return null
      return url.href.replace(/\/$/, '')
    } catch {
      return null
    }
  }

  function addWebsite(event) {
    event.preventDefault()

    const url = normaliseUrl(websiteInput)
    if (!url) {
      notify('Enter a valid website address.')
      return
    }

    const domain = new URL(url).hostname
    if (websites.some(item => item.domain === domain)) {
      notify('This website has already been added.')
      return
    }

    const newWebsite = {
      id: Date.now(),
      url,
      domain,
      verified: false,
      createdAt: new Date().toISOString()
    }

    setWebsites(previous => [...previous, newWebsite])
    setSelectedWebsite(url)
    localStorage.setItem('koogleSelectedWebsite', url)
    setWebsiteInput('')
    notify('Website added successfully.')
  }

  function openPlatform(platform) {
    setPlatformModal(platform)
    setPlatformInput('')
  }

  function connectPlatform(event) {
    event.preventDefault()

    const url = normaliseUrl(platformInput)
    if (!url) {
      notify('Enter a valid profile or channel URL.')
      return
    }

    const alreadyAdded = connections.some(
      item => item.platform === platformModal.name &&
        item.url.toLowerCase() === url.toLowerCase()
    )

    if (alreadyAdded) {
      notify('This account is already added.')
      return
    }

    setConnections(previous => [
      ...previous,
      {
        id: Date.now(),
        platform: platformModal.name,
        url,
        addedAt: new Date().toISOString()
      }
    ])

    setPlatformModal(null)
    setPlatformInput('')
    notify(`${platformModal.name} account added.`)
  }

  function removeConnection(id) {
    setConnections(previous => previous.filter(item => item.id !== id))
    notify('Platform account removed.')
  }

  function selectWebsite(website) {
    setSelectedWebsite(website.url)
    localStorage.setItem('koogleSelectedWebsite', website.url)
    setPropertyModal(false)
    setScreen('dashboard')
    setActiveSection('Overview')
  }

  function continueFromAccount() {
    if (websites.length > 0) {
      setPropertyModal(true)
    } else {
      setScreen('addProperty')
    }
  }

  function finishVerification() {
    if (!selectedWebsite) {
      notify('Add or select a website first.')
      return
    }
    setVerificationModal(true)
  }

  function completeDemoVerification() {
    setWebsites(previous =>
      previous.map(website =>
        website.url === selectedWebsite
          ? { ...website, verified: true }
          : website
      )
    )
    setVerificationModal(false)
    notify('Demo verification completed.')
  }

  function inspectUrl(event) {
    event.preventDefault()

    const entered = normaliseUrl(inspectionInput)
    if (!entered) {
      setInspectionResult('Enter a valid URL to inspect.')
      return
    }

    const website = websites.find(item => item.url === selectedWebsite)
    const inspectedHost = new URL(entered).hostname

    if (website && inspectedHost !== website.domain) {
      setInspectionResult(
        `This URL does not belong to the selected property: ${selectedWebsite}`
      )
      return
    }

    setInspectionResult(
      `URL inspection preview: ${entered} is available for inspection. Actual indexing information will be connected to the KOOGLE backend.`
    )
  }

  function addSitemap(event) {
    event.preventDefault()

    const url = normaliseUrl(sitemapInput)
    if (!url) {
      notify('Enter a valid sitemap URL.')
      return
    }

    if (!url.toLowerCase().includes('sitemap')) {
      notify('Please enter a sitemap URL, for example /sitemap.xml.')
      return
    }

    const duplicate = sitemaps.some(
      item => item.property === selectedWebsite && item.url === url
    )

    if (duplicate) {
      notify('This sitemap has already been submitted.')
      return
    }

    setSitemaps(previous => [
      ...previous,
      {
        id: Date.now(),
        property: selectedWebsite,
        url,
        submittedAt: new Date().toLocaleDateString(),
        status: 'Submitted'
      }
    ])

    setSitemapInput('')
    notify('Sitemap added to the demo list.')
  }

  function removeSitemap(id) {
    setSitemaps(previous => previous.filter(item => item.id !== id))
    notify('Sitemap removed.')
  }

  function renderHeader() {
    return (
      <header className="sc-header">
        {screen === 'dashboard' && (
          <button
            className="sc-icon-button"
            onClick={() => setSidebarOpen(value => !value)}
            title="Toggle navigation"
            aria-label="Toggle navigation"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        )}

        <div className="sc-brand">
          <div className="sc-logo-mark" aria-label="KOOGLE logo">
            <span className="sc-logo-yellow"></span>
            <span className="sc-logo-blue"></span>
            <span className="sc-logo-green"></span>
          </div>
          <span>KOOGLE <span className="sc-brand-light">Search Console</span></span>
        </div>

        {/* The welcome page intentionally has no header action buttons. */}
        {screen !== 'welcome' && (
          <div className="sc-header-actions">
            <div className="sc-help-container" ref={helpRef}>
              <button
                className="sc-icon-button"
                title="Help"
                aria-label="Help"
                onClick={() => setHelpOpen(value => !value)}
              >
                <span className="material-symbols-outlined">help_outline</span>
              </button>

              {helpOpen && (
                <div className="sc-dropdown">
                  <h3>Help</h3>
                  <button onClick={() => { notify('Welcome to KOOGLE Search Console.'); setHelpOpen(false) }}>
                    About KOOGLE Search Console
                  </button>
                  <button onClick={() => { notify('Help centre coming soon.'); setHelpOpen(false) }}>
                    Help and support
                  </button>
                  <button onClick={() => { notify('Feedback option coming soon.'); setHelpOpen(false) }}>
                    Send feedback
                  </button>
                </div>
              )}
            </div>

            <button
              className="sc-icon-button"
              title="Settings"
              aria-label="Settings"
              onClick={() => {
                if (screen === 'dashboard') setActiveSection('Settings')
                else notify('Settings are available after selecting a property.')
              }}
            >
              <span className="material-symbols-outlined">settings</span>
            </button>

            <button
              className="sc-icon-button"
              title="Users and permissions"
              aria-label="Users and permissions"
              onClick={() => notify('User permissions will be connected to KOOGLE Accounts.')}
            >
              <span className="material-symbols-outlined">manage_accounts</span>
            </button>

            <div className="sc-menu-wrapper"><AppsMenu /></div>
            <div className="sc-menu-wrapper"><AccountMenu /></div>
          </div>
        )}
      </header>
    )
  }

  function renderWelcome() {
    return (
      <main className="sc-welcome">
        <div className="sc-welcome-text">
          <h1>
            Improve your
            <br />
            performance on
            <br />
            KOOGLE Search
          </h1>
          <p>
            Search Console tools and reports help you measure your site's
            search traffic and performance, fix issues, and make your site
            shine in KOOGLE Search results.
          </p>
          <button
            className="sc-primary-button"
            onClick={() => setScreen('account')}
          >
            Start now
          </button>
        </div>

        <div className="sc-welcome-illustration">
          <div className="sc-gauge">
            <div className="sc-gauge-colours"></div>
            <div className="sc-gauge-centre"></div>
          </div>
          <div className="sc-gauge-side sc-gauge-left"></div>
          <div className="sc-gauge-side sc-gauge-right"></div>
        </div>
      </main>
    )
  }

  function renderAccount() {
    return (
      <main className="sc-account-screen">
        <div className="sc-account-card">
          <div className="sc-account-avatar">K</div>
          <h1>Choose an account</h1>
          <p>Choose a KOOGLE Account to continue to Search Console.</p>

          <button className="sc-account-option" onClick={continueFromAccount}>
            <span className="material-symbols-outlined">account_circle</span>
            Continue with KOOGLE Account
            <span className="material-symbols-outlined">chevron_right</span>
          </button>

          <button className="sc-text-button" onClick={() => setScreen('welcome')}>
            Back
          </button>

          <p className="sc-small-note">
            Account authentication will be connected when KOOGLE Account
            backend is implemented.
          </p>
        </div>
      </main>
    )
  }

  function renderAddProperty() {
    return (
      <main className="sc-add-page">
        <div className="sc-add-card">
          <section className="sc-add-left">
            <h1>Track and improve your performance on KOOGLE Search</h1>

            <form className="sc-website-form" onSubmit={addWebsite}>
              <div className="sc-website-input">
                <span className="material-symbols-outlined">language</span>
                <input
                  value={websiteInput}
                  onChange={event => setWebsiteInput(event.target.value)}
                  placeholder="Enter your website URL"
                  aria-label="Website URL"
                />
                <button type="submit">Add website</button>
              </div>
            </form>

            <div className="sc-platform-heading">
              <span className="sc-new-label">New</span>
              <p>
                Add a platform account or channel to discover how visitors
                find your content on KOOGLE Search.
              </p>
            </div>

            <div className="sc-platform-list">
              {platforms.map(platform => {
                const connected = connections.filter(
                  item => item.platform === platform.name
                )

                return (
                  <div className="sc-platform-group" key={platform.name}>
                    <div className="sc-platform-row">
                      <div className="sc-platform-name">
                        <span className={`sc-platform-icon ${platform.className}`}>
                          {platform.icon}
                        </span>
                        {platform.name}
                      </div>
                      <button type="button" onClick={() => openPlatform(platform)}>
                        Add
                      </button>
                    </div>

                    {connected.map(account => (
                      <div className="sc-connected-row" key={account.id}>
                        <span className="material-symbols-outlined">check_circle</span>
                        <a href={account.url} target="_blank" rel="noreferrer">
                          {account.url}
                        </a>
                        <button type="button" onClick={() => removeConnection(account.id)}>
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>

            <button className="sc-verification-link" onClick={finishVerification}>
              Already started? Finish verification
            </button>

            <button className="sc-text-button" onClick={() => setScreen('account')}>
              Back
            </button>
          </section>

          <section className="sc-add-illustration">
            <div className="sc-landscape">
              <div className="sc-hill hill-one"></div>
              <div className="sc-hill hill-two"></div>
              <div className="sc-hill hill-three"></div>
              <div className="sc-flag">⚑</div>
              <div className="sc-person">●</div>
            </div>
          </section>
        </div>
      </main>
    )
  }

  function renderPageTitle(title, description) {
    return (
      <div className="sc-page-title">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <span className="sc-demo-tag">Frontend preview</span>
      </div>
    )
  }

  function renderOverview() {
    const website = websites.find(item => item.url === selectedWebsite)
    const propertyConnections = connections.filter(item => item.property === selectedWebsite)

    return (
      <>
        {renderPageTitle('Overview', `Performance summary for ${selectedWebsite}`)}

        {!website?.verified && (
          <div className="sc-notice-banner">
            <div>
              <strong>Complete website ownership verification</strong>
              <p>Verify your website to unlock the full Search Console experience.</p>
            </div>
            <button onClick={finishVerification}>Verify ownership</button>
          </div>
        )}

        <div className="sc-metrics">
          {[
            ['Total clicks', '1,248', 'sc-blue'],
            ['Total impressions', '18.6K', 'sc-purple'],
            ['Average CTR', '6.7%', 'sc-green'],
            ['Average position', '8.4', 'sc-orange']
          ].map(([label, value, colour]) => (
            <div className={`sc-metric-card ${colour}`} key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
              <small>Example data</small>
            </div>
          ))}
        </div>

        <div className="sc-panel">
          <div className="sc-panel-heading">
            <div>
              <h2>Performance</h2>
              <p>Search traffic over time</p>
            </div>
            <button className="sc-link-button" onClick={() => setActiveSection('Performance')}>
              View report
            </button>
          </div>
          <div className="sc-chart">
            <div className="sc-chart-bars">
              {chartValues.map((height, index) => (
                <div key={index} style={{ height: `${height}%` }} title={`Example value ${height}`}></div>
              ))}
            </div>
          </div>
          <div className="sc-chart-labels">
            <span>September</span><span>October</span><span>November</span><span>December</span>
          </div>
        </div>

        <div className="sc-two-columns">
          <div className="sc-panel">
            <div className="sc-panel-heading">
              <h2>Indexing</h2>
              <button className="sc-link-button" onClick={() => setActiveSection('Pages')}>View pages</button>
            </div>
            <div className="sc-data-row"><span>Indexed pages</span><strong>24</strong></div>
            <div className="sc-data-row"><span>Not indexed</span><strong>5</strong></div>
          </div>

          <div className="sc-panel">
            <div className="sc-panel-heading">
              <h2>Platform accounts</h2>
              <button className="sc-link-button" onClick={() => setScreen('addProperty')}>Manage</button>
            </div>
            <div className="sc-data-row"><span>Connected accounts</span><strong>{connections.length}</strong></div>
            <p className="sc-muted">Social platform links saved in this browser.</p>
          </div>
        </div>
      </>
    )
  }

  function renderPerformance() {
    const rangeValues = {
      'Last 7 days': [24, 36, 31, 49, 43, 67, 58, 75, 61, 88, 72, 94],
      'Last 28 days': [32, 42, 38, 54, 49, 70, 62, 84, 73, 90, 80, 100],
      'Last 3 months': chartValues,
      'Last 6 months': [20, 32, 28, 40, 37, 54, 48, 66, 61, 79, 86, 100]
    }

    return (
      <>
        {renderPageTitle('Performance', 'Understand how people find your website.')}

        <div className="sc-panel">
          <div className="sc-panel-heading">
            <div>
              <h2>Search results performance</h2>
              <p className="sc-muted">The values below are sample demonstration data.</p>
            </div>
            <select
              value={performanceRange}
              onChange={event => setPerformanceRange(event.target.value)}
              aria-label="Performance date range"
            >
              {Object.keys(rangeValues).map(range => <option key={range}>{range}</option>)}
            </select>
          </div>

          <div className="sc-metrics">
            {[
              ['Total clicks', '1,248', 'sc-blue'],
              ['Total impressions', '18.6K', 'sc-purple'],
              ['Average CTR', '6.7%', 'sc-green'],
              ['Average position', '8.4', 'sc-orange']
            ].map(([label, value, colour]) => (
              <div className={`sc-metric-card ${colour}`} key={label}>
                <span>{label}</span><strong>{value}</strong>
              </div>
            ))}
          </div>

          <div className="sc-chart">
            <div className="sc-chart-bars">
              {rangeValues[performanceRange].map((height, index) => (
                <div key={index} style={{ height: `${height}%` }} title={`Sample point ${index + 1}`}></div>
              ))}
            </div>
          </div>
          <div className="sc-chart-labels">
            <span>Start</span><span>Period 2</span><span>Period 3</span><span>Today</span>
          </div>
        </div>

        <div className="sc-panel">
          <h2>Top search queries</h2>
          {[
            ['koogle search', '420 clicks', '5,200 impressions'],
            ['website performance', '310 clicks', '3,800 impressions'],
            ['search console', '205 clicks', '2,900 impressions'],
            ['web indexing', '125 clicks', '1,700 impressions']
          ].map(row => (
            <div className="sc-data-row" key={row[0]}>
              <span>{row[0]}</span><strong>{row[1]} · {row[2]}</strong>
            </div>
          ))}
        </div>
      </>
    )
  }

  function renderInspection() {
    return (
      <>
        {renderPageTitle('URL inspection', 'Inspect a URL from your selected property.')}

        <div className="sc-panel">
          <h2>Inspect any URL</h2>
          <form className="sc-inspection-form" onSubmit={inspectUrl}>
            <input
              value={inspectionInput}
              onChange={event => setInspectionInput(event.target.value)}
              placeholder={`Inspect URL in ${selectedWebsite}`}
            />
            <button type="submit">Inspect</button>
          </form>

          {inspectionResult && (
            <div className="sc-inspection-result" role="status">
              <span className="material-symbols-outlined">info</span>
              <p>{inspectionResult}</p>
            </div>
          )}
        </div>

        <div className="sc-panel">
          <h2>What URL inspection can show</h2>
          <div className="sc-data-row"><span>Indexing status</span><strong>Demo preview</strong></div>
          <div className="sc-data-row"><span>Last crawl</span><strong>Not connected</strong></div>
          <div className="sc-data-row"><span>Mobile usability</span><strong>Not connected</strong></div>
        </div>
      </>
    )
  }

  function renderPages() {
    const filteredPages = demoPages.filter(page => {
      const matchesFilter = pageFilter === 'All' || page.status === pageFilter
      const matchesSearch = page.url.toLowerCase().includes(pageSearch.toLowerCase())
      return matchesFilter && matchesSearch
    })

    return (
      <>
        {renderPageTitle('Pages', "Understand your website's indexing status.")}

        <div className="sc-metrics">
          <div className="sc-metric-card sc-green"><span>Indexed</span><strong>24</strong><small>Example pages</small></div>
          <div className="sc-metric-card sc-orange"><span>Not indexed</span><strong>5</strong><small>Example pages</small></div>
        </div>

        <div className="sc-panel">
          <div className="sc-panel-heading">
            <h2>Page indexing</h2>
            <input
              className="sc-table-search"
              value={pageSearch}
              onChange={event => setPageSearch(event.target.value)}
              placeholder="Search page URL"
            />
          </div>

          <div className="sc-filter-row">
            {['All', 'Indexed', 'Not indexed'].map(filter => (
              <button
                key={filter}
                className={pageFilter === filter ? 'selected' : ''}
                onClick={() => setPageFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="sc-table-wrap">
            <table className="sc-data-table">
              <thead>
                <tr><th>Page</th><th>Status</th><th>Reason</th><th>Last update</th></tr>
              </thead>
              <tbody>
                {filteredPages.map(page => (
                  <tr key={page.url}>
                    <td>{selectedWebsite}{page.url}</td>
                    <td><span className={`sc-status ${page.status === 'Indexed' ? 'good' : 'warning'}`}>{page.status}</span></td>
                    <td>{page.reason}</td>
                    <td>{page.date}</td>
                  </tr>
                ))}
                {filteredPages.length === 0 && (
                  <tr><td colSpan="4">No pages match your search.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="sc-muted">These rows are example data. Actual crawling and indexing require the KOOGLE backend.</p>
        </div>
      </>
    )
  }

  function renderSitemaps() {
    const propertySitemaps = sitemaps.filter(item => item.property === selectedWebsite)

    return (
      <>
        {renderPageTitle('Sitemaps', 'Submit and manage sitemap files for your website.')}

        <div className="sc-panel">
          <h2>Add a new sitemap</h2>
          <form className="sc-inspection-form" onSubmit={addSitemap}>
            <input
              value={sitemapInput}
              onChange={event => setSitemapInput(event.target.value)}
              placeholder={`${selectedWebsite}/sitemap.xml`}
            />
            <button type="submit">Submit</button>
          </form>
          <p className="sc-muted">Sitemaps are saved locally as a frontend demonstration.</p>
        </div>

        <div className="sc-panel">
          <h2>Submitted sitemaps</h2>
          {propertySitemaps.length === 0 ? (
            <p className="sc-muted">No sitemaps submitted for this property yet.</p>
          ) : (
            propertySitemaps.map(item => (
              <div className="sc-data-row sc-sitemap-row" key={item.id}>
                <div>
                  <strong>{item.url}</strong>
                  <p className="sc-muted">Submitted {item.submittedAt} · {item.status}</p>
                </div>
                <button className="sc-remove-button" onClick={() => removeSitemap(item.id)}>Remove</button>
              </div>
            ))
          )}
        </div>
      </>
    )
  }

  function renderExperience() {
    return (
      <>
        {renderPageTitle('Experience', 'Understand how visitors experience your pages.')}

        <div className="sc-panel">
          <h2>Core Web Vitals</h2>
          <p className="sc-muted">Example values for the frontend prototype.</p>
          <div className="sc-vital-grid">
            <div className="sc-vital-card"><span>Good URLs</span><strong>18</strong><small className="good-text">Good</small></div>
            <div className="sc-vital-card"><span>Needs improvement</span><strong>4</strong><small className="warning-text">Needs improvement</small></div>
            <div className="sc-vital-card"><span>Poor URLs</span><strong>2</strong><small className="bad-text">Poor</small></div>
          </div>
        </div>

        <div className="sc-panel">
          <h2>Other experience checks</h2>
          <div className="sc-data-row"><span>Mobile usability</span><strong>Demo data only</strong></div>
          <div className="sc-data-row"><span>HTTPS</span><strong>Not connected</strong></div>
          <div className="sc-data-row"><span>Page speed</span><strong>Not connected</strong></div>
        </div>
      </>
    )
  }

  function renderLinks() {
    return (
      <>
        {renderPageTitle('Links', 'Understand how pages are linked across the web.')}

        <div className="sc-two-columns">
          <div className="sc-panel">
            <h2>External links</h2>
            <strong className="sc-large-number">128</strong>
            <p className="sc-muted">Example links from other websites.</p>
          </div>
          <div className="sc-panel">
            <h2>Internal links</h2>
            <strong className="sc-large-number">86</strong>
            <p className="sc-muted">Example links between your own pages.</p>
          </div>
        </div>

        <div className="sc-panel">
          <h2>Top linked pages</h2>
          {[
            ['/', '54 links'],
            ['/about', '32 links'],
            ['/products', '24 links'],
            ['/contact', '18 links']
          ].map(([url, count]) => (
            <div className="sc-data-row" key={url}>
              <span>{selectedWebsite}{url}</span><strong>{count}</strong>
            </div>
          ))}
          <p className="sc-muted">Real link discovery will require crawling and backend integration.</p>
        </div>
      </>
    )
  }

  function renderSettings() {
    const website = websites.find(item => item.url === selectedWebsite)

    return (
      <>
        {renderPageTitle('Settings', 'Manage your selected property.')}

        <div className="sc-panel">
          <h2>Property settings</h2>
          <div className="sc-data-row"><span>Selected property</span><strong>{selectedWebsite}</strong></div>
          <div className="sc-data-row"><span>Property type</span><strong>URL prefix</strong></div>
          <div className="sc-data-row">
            <span>Ownership status</span>
            <strong>{website?.verified ? 'Verified' : 'Not verified'}</strong>
          </div>
          <button className="sc-secondary-button" onClick={finishVerification}>
            Manage verification
          </button>
        </div>

        <div className="sc-panel">
          <h2>Users and permissions</h2>
          <p className="sc-muted">Manage who can access this property.</p>
          <div className="sc-data-row"><span>Current account</span><strong>KOOGLE Account</strong></div>
          <button className="sc-secondary-button" onClick={() => notify('User management will be connected to KOOGLE Account backend.')}>
            Manage users
          </button>
        </div>

        <div className="sc-panel">
          <h2>Property management</h2>
          <p className="sc-muted">Your website and connected platform details are stored in this browser for now.</p>
          <div className="sc-data-row"><span>Connected platforms</span><strong>{connections.length}</strong></div>
          <div className="sc-data-row"><span>Submitted sitemaps</span><strong>{sitemaps.filter(item => item.property === selectedWebsite).length}</strong></div>
        </div>
      </>
    )
  }

  function renderDashboardSection() {
    switch (activeSection) {
      case 'Overview': return renderOverview()
      case 'Performance': return renderPerformance()
      case 'URL inspection': return renderInspection()
      case 'Pages': return renderPages()
      case 'Sitemaps': return renderSitemaps()
      case 'Experience': return renderExperience()
      case 'Links': return renderLinks()
      case 'Settings': return renderSettings()
      default: return renderOverview()
    }
  }

  function renderDashboard() {
    return (
      <div className={`sc-dashboard ${sidebarOpen ? '' : 'sc-sidebar-hidden'}`}>
        <aside className="sc-sidebar">
          <button className="sc-property-selector" onClick={() => setPropertyModal(true)}>
            <span className="material-symbols-outlined">language</span>
            <span>{selectedWebsite}</span>
            <span className="material-symbols-outlined">expand_more</span>
          </button>

          <button className="sc-add-property-button" onClick={() => setScreen('addProperty')}>
            <span className="material-symbols-outlined">add</span>
            Add property
          </button>

          <nav>
            {navigation.map(item => (
              <button
                key={item.name}
                className={activeSection === item.name ? 'active' : ''}
                onClick={() => setActiveSection(item.name)}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>
        </aside>

        <main className="sc-dashboard-main">
          {renderDashboardSection()}
        </main>
      </div>
    )
  }

  return (
    <div className="sc-app">
      {renderHeader()}

      {screen === 'welcome' && renderWelcome()}
      {screen === 'account' && renderAccount()}
      {screen === 'addProperty' && renderAddProperty()}
      {screen === 'dashboard' && renderDashboard()}

      {platformModal && (
        <div className="sc-modal-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget) setPlatformModal(null)
        }}>
          <div className="sc-modal">
            <div className="sc-modal-heading">
              <h2>Add {platformModal.name} account</h2>
              <button onClick={() => setPlatformModal(null)} aria-label="Close">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p>Enter the public profile or channel URL you want to associate with your property.</p>
            <form onSubmit={connectPlatform}>
              <label>Profile or channel URL</label>
              <input
                value={platformInput}
                onChange={event => setPlatformInput(event.target.value)}
                placeholder={platformModal.placeholder}
                autoFocus
              />
              <div className="sc-modal-actions">
                <button type="button" className="sc-cancel-button" onClick={() => setPlatformModal(null)}>Cancel</button>
                <button type="submit" className="sc-primary-button">Add account</button>
              </div>
            </form>
            <p className="sc-small-note">
              This saves the public URL in this browser. Official platform authorisation requires API integration.
            </p>
          </div>
        </div>
      )}

      {verificationModal && (
        <div className="sc-modal-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget) setVerificationModal(false)
        }}>
          <div className="sc-modal">
            <div className="sc-modal-heading">
              <h2>Verify website ownership</h2>
              <button onClick={() => setVerificationModal(false)} aria-label="Close">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p>Selected property: <strong>{selectedWebsite}</strong></p>
            <h3>HTML file verification</h3>
            <p>In the full product, KOOGLE will provide a verification file to upload to your website's root directory.</p>
            <div className="sc-verification-code">koogle-site-verification=YOUR_UNIQUE_CODE</div>
            <p className="sc-small-note">
              This is a demonstration. Actual ownership checks must be performed by the backend.
            </p>
            <div className="sc-modal-actions">
              <button className="sc-cancel-button" onClick={() => setVerificationModal(false)}>Cancel</button>
              <button className="sc-primary-button" onClick={completeDemoVerification}>Complete demo verification</button>
            </div>
          </div>
        </div>
      )}

      {propertyModal && (
        <div className="sc-modal-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget) setPropertyModal(false)
        }}>
          <div className="sc-modal">
            <div className="sc-modal-heading">
              <h2>Select property</h2>
              <button onClick={() => setPropertyModal(false)} aria-label="Close">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            {websites.length === 0 && <p>No websites have been added yet.</p>}
            {websites.map(website => (
              <button className="sc-property-option" key={website.id} onClick={() => selectWebsite(website)}>
                <span className="material-symbols-outlined">language</span>
                <span>{website.url}</span>
                <span className="sc-property-status">{website.verified ? 'Verified' : 'Unverified'}</span>
              </button>
            ))}
            <button className="sc-secondary-button" onClick={() => {
              setPropertyModal(false)
              setScreen('addProperty')
            }}>
              + Add property
            </button>
          </div>
        </div>
      )}

      {notice && <div className="sc-toast" role="status">{notice}</div>}
    </div>
  )
}

export default SearchConsole
