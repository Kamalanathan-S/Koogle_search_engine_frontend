
import './News.css'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import AppsMenu from './components/AppsMenu'
import AccountMenu from './components/AccountMenu'

const categories = [
  'Home', 'For you', 'Following', 'News Showcase', 'India',
  'World', 'Local', 'Business', 'Technology', 'Entertainment',
  'Sports', 'Science', 'Health'
]

const relatedStories = [
  { category: 'India', source: 'KOOGLE India', title: 'Latest developments and important updates from India', time: '45 minutes ago' },
  { category: 'World', source: 'KOOGLE World', title: 'Major international news and global developments', time: '1 hour ago' },
  { category: 'Technology', source: 'KOOGLE Technology', title: 'New developments in Artificial Intelligence', time: '2 hours ago' },
  { category: 'Business', source: 'KOOGLE Business', title: 'Latest business and economic developments', time: '3 hours ago' },
  { category: 'Science', source: 'KOOGLE Science', title: 'Discoveries and developments in science', time: '4 hours ago' },
  { category: 'Sports', source: 'KOOGLE Sports', title: 'Latest cricket news and match updates', time: '2 hours ago' },
  { category: 'Entertainment', source: 'KOOGLE Entertainment', title: 'Latest movies and entertainment updates', time: '3 hours ago' },
  { category: 'Local', source: 'KOOGLE Local', title: 'Latest updates from your local area', time: '5 hours ago' },
  { category: 'Health', source: 'KOOGLE Health', title: 'Latest health and wellness developments', time: '6 hours ago' }
]

const extraStories = [
  { category: 'Business', source: 'KOOGLE Business', title: 'Latest business and economic developments', time: '3 hours ago' },
  { category: 'Science', source: 'KOOGLE Science', title: 'Discoveries and developments in science', time: '4 hours ago' }
]

const localNews = [
  { category: 'Local', source: 'KOOGLE Local', title: 'Latest updates from your local area', time: '5 hours ago' },
  { category: 'Local', source: 'KOOGLE Tamil Nadu', title: 'Important news and developments across Tamil Nadu', time: 'Yesterday' }
]

const picksForYou = [
  { category: 'Sports', source: 'KOOGLE Sports', title: 'Latest cricket news and match updates', time: '2 hours ago' },
  { category: 'Entertainment', source: 'KOOGLE Entertainment', title: 'Latest movies and entertainment updates', time: '3 hours ago' },
  { category: 'Technology', source: 'KOOGLE Technology', title: 'New developments in Artificial Intelligence', time: '2 hours ago' },
  { category: 'Science', source: 'KOOGLE Science', title: 'Discoveries and developments in science', time: '4 hours ago' }
]

const followingStories = [
  { category: 'Technology', source: 'KOOGLE Technology', title: 'Latest technology and AI developments', time: '1 hour ago' },
  { category: 'Business', source: 'KOOGLE Business', title: 'Business and market updates', time: '2 hours ago' },
  { category: 'Sports', source: 'KOOGLE Sports', title: 'Latest cricket and sports updates', time: '3 hours ago' }
]

const showcaseStories = [
  { category: 'News Showcase', source: 'KOOGLE News Showcase', title: 'Explore trusted journalism and important stories', time: '1 hour ago' },
  { category: 'News Showcase', source: 'KOOGLE News Showcase', title: 'In-depth reporting on technology and innovation', time: '2 hours ago' },
  { category: 'News Showcase', source: 'KOOGLE News Showcase', title: 'Discover perspectives on global developments', time: '3 hours ago' }
]

const mainStories = {
  Home: { source: 'KOOGLE News', title: 'Latest important news and developments from around the world' },
  India: { source: 'KOOGLE India', title: 'Latest developments and important updates from India' },
  World: { source: 'KOOGLE World', title: 'Major international news and global developments' },
  Local: { source: 'KOOGLE Local', title: 'Latest updates from your local area' },
  Business: { source: 'KOOGLE Business', title: 'Latest business and economic developments' },
  Technology: { source: 'KOOGLE Technology', title: 'New developments in Artificial Intelligence' },
  Entertainment: { source: 'KOOGLE Entertainment', title: 'Latest movies and entertainment updates' },
  Sports: { source: 'KOOGLE Sports', title: 'Latest cricket news and match updates' },
  Science: { source: 'KOOGLE Science', title: 'Discoveries and developments in science' },
  Health: { source: 'KOOGLE Health', title: 'Latest health and wellness developments' }
}

// Convert labels such as "2 hours ago" into milliseconds.
function getStoryAge(timeLabel = '') {
  const time = timeLabel.toLowerCase().trim()

  if (time.includes('just now')) return 0
  if (time.includes('yesterday')) return 24 * 60 * 60 * 1000

  const match = time.match(/(\d+)\s*(minute|hour|day|week|month|year)/)

  if (!match) return null

  const amount = Number(match[1])
  const unit = match[2]

  const unitInMs = {
    minute: 60 * 1000,
    hour: 60 * 60 * 1000,
    day: 24 * 60 * 60 * 1000,
    week: 7 * 24 * 60 * 60 * 1000,
    month: 30 * 24 * 60 * 60 * 1000,
    year: 365 * 24 * 60 * 60 * 1000
  }

  return amount * unitInMs[unit]
}

function matchesDateFilter(timeLabel, selectedDate) {
  if (selectedDate === 'Any time') return true

  const age = getStoryAge(timeLabel)
  if (age === null) return false

  const limits = {
    'Past hour': 60 * 60 * 1000,
    'Past 24 hours': 24 * 60 * 60 * 1000,
    'Past week': 7 * 24 * 60 * 60 * 1000,
    'Past month': 30 * 24 * 60 * 60 * 1000,
    'Past year': 365 * 24 * 60 * 60 * 1000
  }

  return age <= limits[selectedDate]
}

function News() {
  const navigate = useNavigate()

  const [showHelpMenu, setShowHelpMenu] = useState(false)
  const helpMenuRef = useRef(null)

  const [showSettingsMenu, setShowSettingsMenu] = useState(false)
  const settingsMenuRef = useRef(null)

  const [toastMessage, setToastMessage] = useState('')

  // Read the previously selected category when the page first loads.
  const [activeCategory, setActiveCategory] = useState(() => {
    try {
      const savedCategory = localStorage.getItem('koogleNewsCategory')
      return categories.includes(savedCategory) ? savedCategory : 'Home'
    } catch {
      return 'Home'
    }
  })

  const [isLoading, setIsLoading] = useState(false)
  const loadingTimerRef = useRef(null)

  const [expandedSections, setExpandedSections] = useState({
    topStories: true,
    localNews: true,
    picks: true,
    moreHeadlines: false
  })

  const [searchText, setSearchText] = useState('')
  const [searchSubmitted, setSearchSubmitted] = useState(false)
  const [showSearchOptions, setShowSearchOptions] = useState(false)
  const searchWrapperRef = useRef(null)

  const [showWeatherForecast, setShowWeatherForecast] = useState(false)

  const [searchFilters, setSearchFilters] = useState({
    exactPhrase: '',
    hasWords: '',
    excludeWords: '',
    website: '',
    date: 'Any time'
  })

  // Save the selected category whenever it changes.
  useEffect(() => {
    try {
      localStorage.setItem('koogleNewsCategory', activeCategory)
    } catch {
      // The page can still work if browser storage is unavailable.
    }
  }, [activeCategory])

  // Clear a pending loading timer if the page is closed.
  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current)
      }
    }
  }, [])

  // Close dropdowns when the user clicks outside them.
  useEffect(() => {
    function handleOutsideClick(event) {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(event.target)) {
        setShowSearchOptions(false)
      }

      if (helpMenuRef.current && !helpMenuRef.current.contains(event.target)) {
        setShowHelpMenu(false)
      }

      if (settingsMenuRef.current && !settingsMenuRef.current.contains(event.target)) {
        setShowSettingsMenu(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [])

  // Automatically hide toast notifications.
  useEffect(() => {
    if (!toastMessage) return

    const timer = setTimeout(() => setToastMessage(''), 3000)
    return () => clearTimeout(timer)
  }, [toastMessage])

  function showToast(message) {
    setToastMessage(message)
  }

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

  function updateSearchFilter(name, value) {
    setSearchFilters((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  function clearSearchFilters() {
    setSearchFilters({
      exactPhrase: '',
      hasWords: '',
      excludeWords: '',
      website: '',
      date: 'Any time'
    })
  }

  function startLoading(callback) {
    if (loadingTimerRef.current) {
      clearTimeout(loadingTimerRef.current)
    }

    setIsLoading(true)

    loadingTimerRef.current = setTimeout(() => {
      callback()
      setIsLoading(false)
      loadingTimerRef.current = null
    }, 600)
  }

  function handleSearch() {
    setShowSearchOptions(false)
    setSearchSubmitted(true)
    startLoading(() => {})
  }

  function clearSearch() {
    setSearchText('')
    clearSearchFilters()
    setSearchSubmitted(false)
    setActiveCategory('Home')
    setExpandedSections((previous) => ({
      ...previous,
      topStories: true
    }))
  }

  function selectCategory(category) {
    if (category === activeCategory && !searchSubmitted) return

    setSearchSubmitted(false)
    setShowSearchOptions(false)

    startLoading(() => {
      setActiveCategory(category)
    })
  }

  function toggleSection(section) {
    setExpandedSections((previous) => ({
      ...previous,
      [section]: !previous[section]
    }))
  }

  // Combine the sample stories and remove duplicates.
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

  const uniqueNewsStories = allNewsStories.filter(
    (story, index, stories) =>
      index === stories.findIndex(
        (item) => item.title === story.title && item.source === story.source
      )
  )

  // Apply the search text and all advanced filters.
  const searchResults = uniqueNewsStories.filter((story) => {
    const searchableText =
      `${story.title} ${story.source} ${story.category || ''}`.toLowerCase()

    const query = searchText.trim().toLowerCase()

    if (query && !searchableText.includes(query)) return false

    const exactPhrase = searchFilters.exactPhrase.trim().toLowerCase()
    if (exactPhrase && !searchableText.includes(exactPhrase)) return false

    const requiredWords = searchFilters.hasWords
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)

    if (!requiredWords.every((word) => searchableText.includes(word))) {
      return false
    }

    const excludedWords = searchFilters.excludeWords
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)

    if (excludedWords.some((word) => searchableText.includes(word))) {
      return false
    }

    const website = searchFilters.website.trim().toLowerCase()
    if (website && !story.source.toLowerCase().includes(website)) {
      return false
    }

    if (!matchesDateFilter(story.time, searchFilters.date)) {
      return false
    }

    return true
  })

  const filteredStories =
    activeCategory === 'For you'
      ? picksForYou
      : activeCategory === 'Following'
        ? followingStories
        : activeCategory === 'News Showcase'
          ? showcaseStories
          : activeCategory === 'Home'
            ? relatedStories
            : relatedStories.filter((story) => story.category === activeCategory)

  const mainStory = mainStories[activeCategory] || mainStories.Home

  const filteredLocalNews =
    activeCategory === 'Home' || activeCategory === 'Local'
      ? localNews
      : []

  const filteredPicks =
    activeCategory === 'Following'
      ? followingStories
      : activeCategory === 'News Showcase'
        ? showcaseStories
        : activeCategory === 'Home' || activeCategory === 'For you'
          ? picksForYou
          : picksForYou.filter((story) => story.category === activeCategory)

  const displayedStories = searchSubmitted ? searchResults : filteredStories

  return (
    <div className="news-page">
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

        <div className="news-search-wrapper" ref={searchWrapperRef}>
          <div className="news-search">
            <span className="material-symbols-outlined">search</span>

            <input
              type="text"
              placeholder="Search for topics, locations & sources"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') handleSearch()
              }}
            />

            <button
              type="button"
              aria-label="Advanced search options"
              aria-expanded={showSearchOptions}
              onClick={() => setShowSearchOptions((previous) => !previous)}
            >
              <span className="material-symbols-outlined">
                {showSearchOptions ? 'arrow_drop_up' : 'arrow_drop_down'}
              </span>
            </button>
          </div>

          {showSearchOptions && (
            <div className="advanced-search-panel">
              <p className="advanced-search-title">Narrow your search results</p>

              <div className="advanced-search-field">
                <label>Exact phrase</label>
                <input
                  value={searchFilters.exactPhrase}
                  onChange={(event) => updateSearchFilter('exactPhrase', event.target.value)}
                />
              </div>

              <div className="advanced-search-field">
                <label>Has words</label>
                <input
                  value={searchFilters.hasWords}
                  onChange={(event) => updateSearchFilter('hasWords', event.target.value)}
                />
              </div>

              <div className="advanced-search-field">
                <label>Exclude words</label>
                <input
                  value={searchFilters.excludeWords}
                  onChange={(event) => updateSearchFilter('excludeWords', event.target.value)}
                />
              </div>

              <div className="advanced-search-field">
                <label>Website</label>
                <input
                  value={searchFilters.website}
                  onChange={(event) => updateSearchFilter('website', event.target.value)}
                />
              </div>

              <div className="advanced-search-field">
                <label>Date</label>
                <select
                  value={searchFilters.date}
                  onChange={(event) => updateSearchFilter('date', event.target.value)}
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
                <button type="button" onClick={clearSearchFilters}>Clear</button>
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

        <div className="news-header-right">
          <div className="news-help-wrapper" ref={helpMenuRef}>
            <button
              type="button"
              className="news-icon-button"
              aria-label="Help"
              aria-expanded={showHelpMenu}
              onClick={() => {
                setShowHelpMenu((previous) => !previous)
                setShowSettingsMenu(false)
              }}
            >
              <span className="material-symbols-outlined">help_outline</span>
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

          <div className="news-settings-wrapper" ref={settingsMenuRef}>
            <button
              type="button"
              className="news-icon-button"
              aria-label="Settings"
              aria-expanded={showSettingsMenu}
              onClick={() => {
                setShowSettingsMenu((previous) => !previous)
                setShowHelpMenu(false)
              }}
            >
              <span className="material-symbols-outlined">settings</span>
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

      <nav className="news-categories">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={activeCategory === category ? 'active' : ''}
            onClick={() => selectCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <main className="news-content">
        <div className="news-briefing-header">
          <div>
            <h1>Your briefing</h1>
            <p>Monday, 14 December</p>
          </div>

          <div className={`weather-card ${showWeatherForecast ? 'weather-expanded' : ''}`}>
            <div className="weather-main">
              <button
                type="button"
                className="weather-arrow"
                aria-label="Toggle weather forecast"
                aria-expanded={showWeatherForecast}
                onClick={() => setShowWeatherForecast((previous) => !previous)}
              >
                <span className="material-symbols-outlined">
                  {showWeatherForecast ? 'chevron_left' : 'chevron_right'}
                </span>
              </button>

              {showWeatherForecast && (
                <div className="weather-forecast">
                  {['Today', 'Tue', 'Wed', 'Thu'].map((day, index) => (
                    <div key={day}>
                      <p>{day}</p>
                      <span className="material-symbols-outlined forecast-icon">
                        partly_cloudy_day
                      </span>
                      <p>{['33° 23°', '33° 24°', '32° 23°', '32° 22°'][index]}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="weather-current">
                <div className="weather-animation">
                  <span className="material-symbols-outlined weather-sun">sunny</span>
                  <span className="material-symbols-outlined weather-cloud">cloud</span>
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

        {isLoading ? (
          <div className="news-loading">
            <div className="news-spinner"></div>
            <p>Finding the latest stories...</p>
          </div>
        ) : (
          <div className="news-dashboard">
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
                  {expandedSections.topStories ? 'expand_less' : 'chevron_right'}
                </span>
              </button>

              {expandedSections.topStories && (
                <>
                  {searchSubmitted && (
                    <div className="search-results-summary">
                      <p>
                        {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'} found
                      </p>
                      {searchText.trim() && <span>Search: “{searchText.trim()}”</span>}
                    </div>
                  )}

                  {searchSubmitted && searchResults.length === 0 ? (
                    <div className="no-results-panel">
                      <span className="material-symbols-outlined">search_off</span>
                      <h2>No matching news articles</h2>
                      <p>
                        Try different keywords, remove some filters, or search
                        for another topic.
                      </p>
                      <button type="button" onClick={clearSearch}>
                        Clear search and return to news
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="top-stories-content">
                        {!searchSubmitted && (
                          <article
                            className="main-story"
                            onClick={() => openArticle({
                              ...mainStory,
                              time: '3 hours ago',
                              category: activeCategory
                            })}
                          >
                            <div className="story-image main-story-image">
                              <span>KOOGLE NEWS</span>
                            </div>
                            <p className="story-source">{mainStory.source}</p>
                            <h3>{mainStory.title}</h3>
                            <p className="story-time">3 hours ago</p>
                          </article>
                        )}

                        <div className="related-stories">
                          {displayedStories.map((story, index) => (
                            <article
                              className="related-story"
                              key={`${story.source}-${story.title}-${index}`}
                              onClick={() => openArticle(story)}
                            >
                              <p className="story-source">{story.source}</p>
                              <h3>{story.title}</h3>
                              <p className="story-time">{story.time}</p>
                            </article>
                          ))}
                        </div>
                      </div>

                      {!searchSubmitted && expandedSections.moreHeadlines && (
                        <div className="extra-headlines">
                          {extraStories.map((story, index) => (
                            <article
                              className="related-story"
                              key={`${story.title}-${index}`}
                              onClick={() => openArticle(story)}
                            >
                              <p className="story-source">{story.source}</p>
                              <h3>{story.title}</h3>
                              <p className="story-time">{story.time}</p>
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
                          <span className="material-symbols-outlined">newspaper</span>
                          {expandedSections.moreHeadlines
                            ? 'Show fewer headlines'
                            : 'See more headlines and perspectives'}
                        </button>
                      )}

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
                </>
              )}
            </section>

            {!searchSubmitted && (
              <aside className="news-sidebar">
                <section className="sidebar-section">
                  <button
                    type="button"
                    className="section-heading local-heading"
                    onClick={() => toggleSection('localNews')}
                    aria-expanded={expandedSections.localNews}
                  >
                    Local news
                    <span className="material-symbols-outlined">
                      {expandedSections.localNews ? 'expand_less' : 'chevron_right'}
                    </span>
                  </button>

                  {expandedSections.localNews && filteredLocalNews.map((story, index) => (
                    <article
                      className="sidebar-story"
                      key={`${story.title}-${index}`}
                      onClick={() => openArticle(story)}
                    >
                      <div>
                        <p className="story-source">{story.source}</p>
                        <h3>{story.title}</h3>
                        <p className="story-time">{story.time}</p>
                      </div>
                      <div className="small-story-image">
                        <span className="material-symbols-outlined">article</span>
                      </div>
                    </article>
                  ))}
                </section>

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
                      {expandedSections.picks ? 'expand_less' : 'chevron_right'}
                    </span>
                  </button>

                  {expandedSections.picks && filteredPicks.map((story, index) => (
                    <article
                      className="sidebar-story"
                      key={`${story.title}-${index}`}
                      onClick={() => openArticle(story)}
                    >
                      <div>
                        <p className="story-source">{story.source}</p>
                        <h3>{story.title}</h3>
                        <p className="story-time">{story.time}</p>
                      </div>
                      <div className="small-story-image">
                        <span className="material-symbols-outlined">article</span>
                      </div>
                    </article>
                  ))}
                </section>
              </aside>
            )}
          </div>
        )}
      </main>

      {toastMessage && (
        <div className="news-toast" role="status">
          <span className="material-symbols-outlined">check_circle</span>
          <p>{toastMessage}</p>
        </div>
      )}
    </div>
  )
}

export default News
