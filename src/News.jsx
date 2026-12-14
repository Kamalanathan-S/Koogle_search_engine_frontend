
import './News.css'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import AppsMenu from './components/AppsMenu'
import AccountMenu from './components/AccountMenu'

const categories = [
  'Home',
  'For you',
  'Following',
  'News Showcase',
  'India',
  'World',
  'Local',
  'Business',
  'Technology',
  'Entertainment',
  'Sports',
  'Science',
  'Health'
]

const relatedStories = [
  {
    category: 'India',
    source: 'KOOGLE India',
    title: 'Latest developments and important updates from India',
    time: '45 minutes ago'
  },
  {
    category: 'World',
    source: 'KOOGLE World',
    title: 'Major international news and global developments',
    time: '1 hour ago'
  },
  {
    category: 'Technology',
    source: 'KOOGLE Technology',
    title: 'New developments in Artificial Intelligence',
    time: '2 hours ago'
  },
  {
    category: 'Business',
    source: 'KOOGLE Business',
    title: 'Latest business and economic developments',
    time: '3 hours ago'
  },
  {
    category: 'Science',
    source: 'KOOGLE Science',
    title: 'Discoveries and developments in science',
    time: '4 hours ago'
  },
  {
    category: 'Sports',
    source: 'KOOGLE Sports',
    title: 'Latest cricket news and match updates',
    time: '2 hours ago'
  },
  {
    category: 'Entertainment',
    source: 'KOOGLE Entertainment',
    title: 'Latest movies and entertainment updates',
    time: '3 hours ago'
  },
  {
    category: 'Local',
    source: 'KOOGLE Local',
    title: 'Latest updates from your local area',
    time: '5 hours ago'
  },
  {
    category: 'Health',
    source: 'KOOGLE Health',
    title: 'Latest health and wellness developments',
    time: '6 hours ago'
  }
]

const extraStories = [
  {
    category: 'Business',
    source: 'KOOGLE Business',
    title: 'Latest business and economic developments',
    time: '3 hours ago'
  },
  {
    category: 'Science',
    source: 'KOOGLE Science',
    title: 'Discoveries and developments in science',
    time: '4 hours ago'
  }
]

const localNews = [
  {
    category: 'Local',
    source: 'KOOGLE Local',
    title: 'Latest updates from your local area',
    time: '5 hours ago'
  },
  {
    category: 'Local',
    source: 'KOOGLE Tamil Nadu',
    title: 'Important news and developments across Tamil Nadu',
    time: 'Yesterday'
  }
]

const picksForYou = [
  {
    category: 'Sports',
    source: 'KOOGLE Sports',
    title: 'Latest cricket news and match updates',
    time: '2 hours ago'
  },
  {
    category: 'Entertainment',
    source: 'KOOGLE Entertainment',
    title: 'Latest movies and entertainment updates',
    time: '3 hours ago'
  },
  {
    category: 'Technology',
    source: 'KOOGLE Technology',
    title: 'New developments in Artificial Intelligence',
    time: '2 hours ago'
  },
  {
    category: 'Science',
    source: 'KOOGLE Science',
    title: 'Discoveries and developments in science',
    time: '4 hours ago'
  }
]
const followingStories = [
  {
    category: 'Technology',
    source: 'KOOGLE Technology',
    title: 'Latest technology and AI developments',
    time: '1 hour ago'
  },
  {
    category: 'Business',
    source: 'KOOGLE Business',
    title: 'Business and market updates',
    time: '2 hours ago'
  },
  {
    category: 'Sports',
    source: 'KOOGLE Sports',
    title: 'Latest cricket and sports updates',
    time: '3 hours ago'
  }
]
const showcaseStories = [
  {
    category: 'News Showcase',
    source: 'KOOGLE News Showcase',
    title: 'Explore trusted journalism and important stories',
    time: '1 hour ago'
  },
  {
    category: 'News Showcase',
    source: 'KOOGLE News Showcase',
    title: 'In-depth reporting on technology and innovation',
    time: '2 hours ago'
  },
  {
    category: 'News Showcase',
    source: 'KOOGLE News Showcase',
    title: 'Discover perspectives on global developments',
    time: '3 hours ago'
  }
]
const mainStories = {
  Home: {
    source: 'KOOGLE News',
    title: 'Latest important news and developments from around the world'
  },
  India: {
    source: 'KOOGLE India',
    title: 'Latest developments and important updates from India'
  },
  World: {
    source: 'KOOGLE World',
    title: 'Major international news and global developments'
  },
  Local: {
    source: 'KOOGLE Local',
    title: 'Latest updates from your local area'
  },
  Business: {
    source: 'KOOGLE Business',
    title: 'Latest business and economic developments'
  },
  Technology: {
    source: 'KOOGLE Technology',
    title: 'New developments in Artificial Intelligence'
  },
  Entertainment: {
    source: 'KOOGLE Entertainment',
    title: 'Latest movies and entertainment updates'
  },
  Sports: {
    source: 'KOOGLE Sports',
    title: 'Latest cricket news and match updates'
  },
  Science: {
    source: 'KOOGLE Science',
    title: 'Discoveries and developments in science'
  },
  Health: {
    source: 'KOOGLE Health',
    title: 'Latest health and wellness developments'
  }
}

function News() {
  const navigate = useNavigate()

  // Help menu state
  const [showHelpMenu, setShowHelpMenu] = useState(false)
  const helpMenuRef = useRef(null)

  // Settings menu state
  const [showSettingsMenu, setShowSettingsMenu] = useState(false)
  const settingsMenuRef = useRef(null)

  // Toast notification state
  const [toastMessage, setToastMessage] = useState('')

  // Category navigation
  const [activeCategory, setActiveCategory] = useState('Home')

  // Expandable sections
  const [expandedSections, setExpandedSections] = useState({
    topStories: true,
    localNews: true,
    picks: true,
    moreHeadlines: false
  })

  // Search states
  const [searchText, setSearchText] = useState('')
  const [searchSubmitted, setSearchSubmitted] = useState(false)
  const [showSearchOptions, setShowSearchOptions] = useState(false)

  const searchWrapperRef = useRef(null)

  // Close search dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(event.target)
      ) {
        setShowSearchOptions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Close Help menu when clicking outside
  useEffect(() => {
    function handleHelpClickOutside(event) {
      if (
        helpMenuRef.current &&
        !helpMenuRef.current.contains(event.target)
      ) {
        setShowHelpMenu(false)
      }
    }

    document.addEventListener('mousedown', handleHelpClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleHelpClickOutside)
    }
  }, [])

  // Close Settings menu when clicking outside
  useEffect(() => {
    function handleSettingsClickOutside(event) {
      if (
        settingsMenuRef.current &&
        !settingsMenuRef.current.contains(event.target)
      ) {
        setShowSettingsMenu(false)
      }
    }

    document.addEventListener('mousedown', handleSettingsClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleSettingsClickOutside)
    }
  }, [])

  // Automatically hide toast after 3 seconds
  useEffect(() => {
    if (!toastMessage) return

    const timer = setTimeout(() => {
      setToastMessage('')
    }, 3000)

    return () => clearTimeout(timer)
  }, [toastMessage])

  // Show toast notification
  function showToast(message) {
    setToastMessage(message)
  }

  // Weather forecast state
  const [showWeatherForecast, setShowWeatherForecast] = useState(false)

  // Advanced search filters
  const [searchFilters, setSearchFilters] = useState({
    exactPhrase: '',
    hasWords: '',
    excludeWords: '',
    website: '',
    date: 'Any time'
  })

  // Open an article page
  function openArticle(article) {
    navigate('/article', {
      state: {
        article: {
          ...article,
          time: article.time || '3 hours ago'
        }
      }
    })
  }

  // Update advanced search filters
  function updateSearchFilter(name, value) {
    setSearchFilters((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  // Clear advanced search filters
  function clearSearchFilters() {
    setSearchFilters({
      exactPhrase: '',
      hasWords: '',
      excludeWords: '',
      website: '',
      date: 'Any time'
    })
  }

  // Submit search
  function handleSearch() {
    setSearchSubmitted(true)
    setShowSearchOptions(false)
  }

  // Reset search and return to news
  function clearSearch() {
    setSearchText('')
    clearSearchFilters()
    setSearchSubmitted(false)
    setActiveCategory('Home')
  }

  // Expand or collapse sections
  function toggleSection(section) {
    setExpandedSections((previous) => ({
      ...previous,
      [section]: !previous[section]
    }))
  }

  // Collect all available sample news stories
  const allNewsStories = [
  ...relatedStories,
  ...extraStories,
  ...localNews,
  ...picksForYou,
  ...followingStories,
  ...showcaseStories,
  ...Object.entries(mainStories).map(([category, story]) => ({
    ...story,
    category,
    time: '3 hours ago'
  }))
]

  // Remove duplicate stories
  const uniqueNewsStories = allNewsStories.filter(
    (story, index, stories) =>
      index === stories.findIndex(
        (item) =>
          item.title === story.title &&
          item.source === story.source
      )
  )

  // Apply search text and advanced filters
  const searchResults = uniqueNewsStories.filter((story) => {
    const searchableText =
      `${story.title} ${story.source} ${story.category || ''}`.toLowerCase()

    const query = searchText.trim().toLowerCase()

    if (query && !searchableText.includes(query)) {
      return false
    }

    const exactPhrase =
      searchFilters.exactPhrase.trim().toLowerCase()

    if (exactPhrase && !searchableText.includes(exactPhrase)) {
      return false
    }

    const requiredWords = searchFilters.hasWords
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)

    if (
      !requiredWords.every((word) =>
        searchableText.includes(word)
      )
    ) {
      return false
    }

    const excludedWords = searchFilters.excludeWords
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)

    if (
      excludedWords.some((word) =>
        searchableText.includes(word)
      )
    ) {
      return false
    }

    const website = searchFilters.website.trim().toLowerCase()

    if (
      website &&
      !story.source.toLowerCase().includes(website)
    ) {
      return false
    }

    const time = story.time.toLowerCase()

    if (
      searchFilters.date === 'Past hour' &&
      !time.includes('minute')
    ) {
      return false
    }

    if (
      searchFilters.date === 'Past 24 hours' &&
      !time.includes('minute') &&
      !time.includes('hour')
    ) {
      return false
    }

    if (
      searchFilters.date === 'Past week' &&
      !time.includes('minute') &&
      !time.includes('hour') &&
      !time.includes('yesterday')
    ) {
      return false
    }

    return true
  })

  // Category-based stories
  const filteredStories =
  activeCategory === 'For you'
    ? picksForYou
    : activeCategory === 'Following'
      ? followingStories
      : activeCategory === 'News Showcase'
        ? showcaseStories
        : activeCategory === 'Home'
          ? relatedStories
          : relatedStories.filter(
              (story) => story.category === activeCategory
            )

  const mainStory =
    mainStories[activeCategory] || mainStories.Home

  const filteredLocalNews =
    activeCategory === 'Home' || activeCategory === 'Local'
      ? localNews
      : []

  const filteredPicks =
  activeCategory === 'Following'
    ? followingStories
    : activeCategory === 'News Showcase'
      ? showcaseStories
      : activeCategory === 'Home' ||
        activeCategory === 'For you'
        ? picksForYou
        : picksForYou.filter(
            (story) => story.category === activeCategory
          )

  const displayedStories = searchSubmitted
    ? searchResults
    : filteredStories

  return (
    <div className="news-page">

      {/* Header */}
      <header className="news-header">

        <div className="news-logo">
          <span className="logo-k">K</span>
          <span className="logo-o1">O</span>
          <span className="logo-o2">O</span>
          <span className="logo-g">G</span>
          <span className="logo-l">L</span>
          <span className="logo-e">E</span>
          <span className="news-logo-text">News</span>
        </div>

        {/* Search bar and advanced search */}
        <div className="news-search-wrapper" ref={searchWrapperRef}>

          <div className="news-search">

            <span className="material-symbols-outlined">
              search
            </span>

            <input
              type="text"
              placeholder="Search for topics, locations & sources"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearch()
                }
              }}
            />

            <button
              type="button"
              aria-label="Advanced search options"
              aria-expanded={showSearchOptions}
              onClick={() =>
                setShowSearchOptions(!showSearchOptions)
              }
            >
              <span className="material-symbols-outlined">
                {showSearchOptions
                  ? 'arrow_drop_up'
                  : 'arrow_drop_down'}
              </span>
            </button>

          </div>

          {showSearchOptions && (

            <div className="advanced-search-panel">

              <p className="advanced-search-title">
                Narrow your search results
              </p>

              <div className="advanced-search-field">
                <label>Exact phrase</label>
                <input
                  value={searchFilters.exactPhrase}
                  onChange={(e) =>
                    updateSearchFilter('exactPhrase', e.target.value)
                  }
                />
              </div>

              <div className="advanced-search-field">
                <label>Has words</label>
                <input
                  value={searchFilters.hasWords}
                  onChange={(e) =>
                    updateSearchFilter('hasWords', e.target.value)
                  }
                />
              </div>

              <div className="advanced-search-field">
                <label>Exclude words</label>
                <input
                  value={searchFilters.excludeWords}
                  onChange={(e) =>
                    updateSearchFilter('excludeWords', e.target.value)
                  }
                />
              </div>

              <div className="advanced-search-field">
                <label>Website</label>
                <input
                  value={searchFilters.website}
                  onChange={(e) =>
                    updateSearchFilter('website', e.target.value)
                  }
                />
              </div>

              <div className="advanced-search-field">
                <label>Date</label>

                <select
                  value={searchFilters.date}
                  onChange={(e) =>
                    updateSearchFilter('date', e.target.value)
                  }
                >
                  <option>Any time</option>
                  <option>Past hour</option>
                  <option>Past 24 hours</option>
                  <option>Past week</option>
                  <option>Past month</option>
                  <option>Past year</option>
                </select>
              </div>

              <div className="advanced-search-actions">

                <button
                  type="button"
                  onClick={clearSearchFilters}
                >
                  Clear
                </button>

                <button
                  type="button"
                  className="advanced-search-submit"
                  onClick={handleSearch}
                >
                  Search
                </button>

              </div>

            </div>

          )}

        </div>

        {/* Header icons */}
        <div className="news-header-right">

          {/* Help menu */}
          <div className="news-help-wrapper" ref={helpMenuRef}>

            <button
              type="button"
              className="news-icon-button"
              aria-label="Help"
              aria-expanded={showHelpMenu}
              onClick={() => {
                setShowHelpMenu(!showHelpMenu)
                setShowSettingsMenu(false)
              }}
            >
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>

            {showHelpMenu && (
              <div className="news-help-menu">

                <button onClick={() => {
                  setShowHelpMenu(false)
                  showToast('Welcome to KOOGLE News!')
                }}>
                  <span className="material-symbols-outlined">info</span>
                  About KOOGLE News
                </button>

                <button onClick={() => {
                  setShowHelpMenu(false)
                  showToast('Help and support will be available here.')
                }}>
                  <span className="material-symbols-outlined">support_agent</span>
                  Help and support
                </button>

                <button onClick={() => {
                  setShowHelpMenu(false)
                  showToast('Feedback feature will be connected later.')
                }}>
                  <span className="material-symbols-outlined">feedback</span>
                  Send feedback
                </button>

              </div>
            )}

          </div>

          {/* Settings menu */}
          <div className="news-settings-wrapper" ref={settingsMenuRef}>

            <button
              type="button"
              className="news-icon-button"
              aria-label="Settings"
              aria-expanded={showSettingsMenu}
              onClick={() => {
                setShowSettingsMenu(!showSettingsMenu)
                setShowHelpMenu(false)
              }}
            >
              <span className="material-symbols-outlined">
                settings
              </span>
            </button>

            {showSettingsMenu && (
              <div className="news-settings-menu">

                <button onClick={() => {
                  setShowSettingsMenu(false)
                  showToast('Language settings will be available later.')
                }}>
                  <span className="material-symbols-outlined">language</span>
                  Language
                </button>

                <button onClick={() => {
                  setShowSettingsMenu(false)
                  showToast('Appearance settings will be available later.')
                }}>
                  <span className="material-symbols-outlined">palette</span>
                  Appearance
                </button>

                <button onClick={() => {
                  setShowSettingsMenu(false)
                  showToast('Notification settings will be available later.')
                }}>
                  <span className="material-symbols-outlined">notifications</span>
                  Notifications
                </button>

                <button onClick={() => {
                  setShowSettingsMenu(false)
                  showToast('Your news preferences will be available later.')
                }}>
                  <span className="material-symbols-outlined">tune</span>
                  News preferences
                </button>

              </div>
            )}

          </div>

          <AppsMenu />
          <AccountMenu />

        </div>

      </header>

      {/* Category navigation */}
      <nav className="news-categories">

        {categories.map((category) => (
          <button
            type="button"
            className={
              activeCategory === category ? 'active' : ''
            }
            key={category}
            onClick={() => {
              setActiveCategory(category)
              setSearchSubmitted(false)
            }}
          >
            {category}
          </button>
        ))}

      </nav>

      {/* Main dashboard */}
      <main className="news-content">

        {/* Briefing header */}
        <div className="news-briefing-header">

          <div>
            <h1>Your briefing</h1>
            <p>Monday, 14 December</p>
          </div>

          {/* Weather card */}
          <div
            className={`weather-card ${
              showWeatherForecast ? 'weather-expanded' : ''
            }`}
          >

            <div className="weather-main">

              <button
                type="button"
                className="weather-arrow"
                aria-label="Toggle weather forecast"
                aria-expanded={showWeatherForecast}
                onClick={() =>
                  setShowWeatherForecast(!showWeatherForecast)
                }
              >
                <span className="material-symbols-outlined">
                  {showWeatherForecast
                    ? 'chevron_left'
                    : 'chevron_right'}
                </span>
              </button>

              {/* Weather forecast */}
              {showWeatherForecast && (

                <div className="weather-forecast">

                  <div>
                    <p>Today</p>
                    <span className="material-symbols-outlined forecast-icon">
                      partly_cloudy_day
                    </span>
                    <p>33° 23°</p>
                  </div>

                  <div>
                    <p>Tue</p>
                    <span className="material-symbols-outlined forecast-icon">
                      partly_cloudy_day
                    </span>
                    <p>33° 24°</p>
                  </div>

                  <div>
                    <p>Wed</p>
                    <span className="material-symbols-outlined forecast-icon">
                      partly_cloudy_day
                    </span>
                    <p>32° 23°</p>
                  </div>

                  <div>
                    <p>Thu</p>
                    <span className="material-symbols-outlined forecast-icon">
                      partly_cloudy_day
                    </span>
                    <p>32° 22°</p>
                  </div>

                </div>

              )}

              {/* Current weather */}
              <div className="weather-current">

                <div className="weather-animation">

                  <span className="material-symbols-outlined weather-sun">
                    sunny
                  </span>

                  <span className="material-symbols-outlined weather-cloud">
                    cloud
                  </span>

                </div>

                <div>
                  <p>Tamil Nadu</p>
                  <h2>33°C</h2>
                  <span>Weather preview</span>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* News dashboard */}
        <div className="news-dashboard">

          {/* Top stories */}
          <section className="top-stories-section">

            <button
              type="button"
              className="section-heading top-heading"
              onClick={() => toggleSection('topStories')}
              aria-expanded={expandedSections.topStories}
            >
              {searchSubmitted
                ? 'Search results'
                : activeCategory === 'Home'
                  ? 'Top stories'
                  : `Latest in ${activeCategory}`}

              <span className="material-symbols-outlined">
                {expandedSections.topStories
                  ? 'expand_less'
                  : 'chevron_right'}
              </span>

            </button>

            {expandedSections.topStories && (

              <>

                <div className="top-stories-content">

                  {/* Main story */}
                  {!searchSubmitted && (

                    <article
                      className="main-story"
                      onClick={() =>
                        openArticle({
                          ...mainStory,
                          time: '3 hours ago',
                          category: activeCategory
                        })
                      }
                    >

                      <div className="story-image main-story-image">
                        <span>KOOGLE NEWS</span>
                      </div>

                      <p className="story-source">
                        {mainStory.source}
                      </p>

                      <h3>{mainStory.title}</h3>

                      <p className="story-time">
                        3 hours ago
                      </p>

                    </article>

                  )}

                  {/* Related stories or search results */}
                  <div className="related-stories">

                    {displayedStories.length > 0 ? (

                      displayedStories.map((story, index) => (

                        <article
                          className="related-story"
                          key={`${story.source}-${story.title}-${index}`}
                          onClick={() => openArticle(story)}
                        >

                          <p className="story-source">
                            {story.source}
                          </p>

                          <h3>{story.title}</h3>

                          <p className="story-time">
                            {story.time}
                          </p>

                        </article>

                      ))

                    ) : (

                      <p className="no-search-results">
                        No matching news articles found.
                      </p>

                    )}

                  </div>

                </div>

                {/* Extra headlines */}
                {!searchSubmitted && expandedSections.moreHeadlines && (

                  <div className="extra-headlines">

                    {extraStories.map((story, index) => (

                      <article
                        className="related-story"
                        key={index}
                        onClick={() => openArticle(story)}
                      >

                        <p className="story-source">
                          {story.source}
                        </p>

                        <h3>{story.title}</h3>

                        <p className="story-time">
                          {story.time}
                        </p>

                      </article>

                    ))}

                  </div>

                )}

                {!searchSubmitted && (

                  <button
                    type="button"
                    className="more-headlines"
                    onClick={() => toggleSection('moreHeadlines')}
                  >

                    <span className="material-symbols-outlined">
                      newspaper
                    </span>

                    {expandedSections.moreHeadlines
                      ? 'Show fewer headlines'
                      : 'See more headlines and perspectives'}

                  </button>

                )}

                {/* Clear search */}
                {searchSubmitted && (

                  <button
                    type="button"
                    className="more-headlines"
                    onClick={clearSearch}
                  >
                    Clear search and return to news
                  </button>

                )}

              </>

            )}

          </section>

          {/* Right sidebar */}
          {!searchSubmitted && (

            <aside className="news-sidebar">

              {/* Local news */}
              <section className="sidebar-section">

                <button
                  type="button"
                  className="section-heading local-heading"
                  onClick={() => toggleSection('localNews')}
                  aria-expanded={expandedSections.localNews}
                >
                  Local news

                  <span className="material-symbols-outlined">
                    {expandedSections.localNews
                      ? 'expand_less'
                      : 'chevron_right'}
                  </span>

                </button>

                {expandedSections.localNews && (

                  filteredLocalNews.map((story, index) => (

                    <article
                      className="sidebar-story"
                      key={index}
                      onClick={() => openArticle(story)}
                    >

                      <div>

                        <p className="story-source">
                          {story.source}
                        </p>

                        <h3>{story.title}</h3>

                        <p className="story-time">
                          {story.time}
                        </p>

                      </div>

                      <div className="small-story-image">

                        <span className="material-symbols-outlined">
                          article
                        </span>

                      </div>

                    </article>

                  ))

                )}

              </section>

              {/* Picks for you */}
              <section className="sidebar-section">

                <button
  type="button"
  className="section-heading picks-heading"
  onClick={() => toggleSection('picks')}
  aria-expanded={expandedSections.picks}
>
  {activeCategory === 'Following'
    ? 'Following'
    : activeCategory === 'News Showcase'
      ? 'News Showcase'
      : 'Picks for you'}

  <span className="material-symbols-outlined">
    {expandedSections.picks
      ? 'expand_less'
      : 'chevron_right'}
  </span>
</button>

                {expandedSections.picks && (

                  filteredPicks.map((story, index) => (

                    <article
                      className="sidebar-story"
                      key={index}
                      onClick={() => openArticle(story)}
                    >

                      <div>

                        <p className="story-source">
                          {story.source}
                        </p>

                        <h3>{story.title}</h3>

                        <p className="story-time">
                          {story.time}
                        </p>

                      </div>

                      <div className="small-story-image">

                        <span className="material-symbols-outlined">
                          article
                        </span>

                      </div>

                    </article>

                  ))

                )}

              </section>

            </aside>

          )}

        </div>

      </main>

      {/* Toast notification */}
      {toastMessage && (
        <div className="news-toast" role="status">
          <span className="material-symbols-outlined">
            check_circle
          </span>
          <p>{toastMessage}</p>
        </div>
      )}

    </div>
  )
}

export default News
