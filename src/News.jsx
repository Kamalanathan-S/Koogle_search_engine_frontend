
import './News.css'
import { useState } from 'react'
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
    source: 'KOOGLE Business',
    title: 'Latest business and economic developments',
    time: '3 hours ago'
  },
  {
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
    title: 'Latest technology and AI developments',
    time: '2 hours ago'
  },
  {
    category: 'Science',
    source: 'KOOGLE Science',
    title: 'Interesting scientific discoveries',
    time: '4 hours ago'
  }
]
const mainStories = {
  Home: {
    source: 'KOOGLE News',
    title: 'Latest important news and developments from around the world'
  },
  India: {
    source: 'KOOGLE India',
    title: 'Important developments and breaking news from across India'
  },
  World: {
    source: 'KOOGLE World',
    title: 'Major international events and updates from around the world'
  },
  Local: {
    source: 'KOOGLE Local',
    title: 'Latest news and important updates from your local area'
  },
  Business: {
    source: 'KOOGLE Business',
    title: 'Latest business, economy and market developments'
  },
  Technology: {
    source: 'KOOGLE Technology',
    title: 'Latest technology updates and artificial intelligence developments'
  },
  Entertainment: {
    source: 'KOOGLE Entertainment',
    title: 'Latest movies, entertainment and celebrity updates'
  },
  Sports: {
    source: 'KOOGLE Sports',
    title: 'Latest sports news, cricket updates and match highlights'
  },
  Science: {
    source: 'KOOGLE Science',
    title: 'New scientific discoveries and research developments'
  },
  Health: {
    source: 'KOOGLE Health',
    title: 'Latest health, medical research and wellness updates'
  }
}
function News() {
  const navigate = useNavigate()

  function openArticle(article) {
  navigate('/article', {
    state: { article }
  })
  }

  // Category navigation
  const [activeCategory, setActiveCategory] = useState('Home')

  // Expandable sections
  const [expandedSections, setExpandedSections] = useState({
    topStories: true,
    localNews: true,
    picks: true,
    moreHeadlines: false
  })
  

  // Search dropdown and weather forecast
  const [showSearchOptions, setShowSearchOptions] = useState(false)
  const [showWeatherForecast, setShowWeatherForecast] = useState(false)

  // Advanced search filter values
  const [searchFilters, setSearchFilters] = useState({
    exactPhrase: '',
    hasWords: '',
    excludeWords: '',
    website: '',
    date: 'Any time'
  })

  // Filter stories based on selected category
  const filteredStories =
    activeCategory === 'Home' ||
    activeCategory === 'For you' ||
    activeCategory === 'Following' ||
    activeCategory === 'News Showcase'
      ? relatedStories
      : relatedStories.filter(
          (story) => story.category === activeCategory
        )
  const mainStory =mainStories[activeCategory] || mainStories.Home
  const filteredLocalNews =
  activeCategory === 'Home' || activeCategory === 'Local'
    ? localNews
    : []

const filteredPicks =
  activeCategory === 'Home' ||
  activeCategory === 'For you' ||
  activeCategory === 'Following' ||
  activeCategory === 'News Showcase'
    ? picksForYou
    : picksForYou.filter(
        (story) => story.category === activeCategory
      )

  // Update search filters
  function updateSearchFilter(name, value) {
    setSearchFilters((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  // Clear search filters
  function clearSearchFilters() {
    setSearchFilters({
      exactPhrase: '',
      hasWords: '',
      excludeWords: '',
      website: '',
      date: 'Any time'
    })
  }

  // Expand or collapse sections
  function toggleSection(section) {
    setExpandedSections((previous) => ({
      ...previous,
      [section]: !previous[section]
    }))
  }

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
        <div className="news-search-wrapper">

          <div className="news-search">

            <span className="material-symbols-outlined">
              search
            </span>

            <input
              type="text"
              placeholder="Search for topics, locations & sources"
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
                  onClick={() => setShowSearchOptions(false)}
                >
                  Search
                </button>

              </div>

            </div>

          )}

        </div>

        {/* Header icons */}
        <div className="news-header-right">

          <button
            type="button"
            className="news-icon-button"
            aria-label="Help"
          >
            <span className="material-symbols-outlined">
              help_outline
            </span>
          </button>

          <button
            type="button"
            className="news-icon-button"
            aria-label="Settings"
          >
            <span className="material-symbols-outlined">
              settings
            </span>
          </button>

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
            onClick={() => setActiveCategory(category)}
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
              {activeCategory === 'Home'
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
                  <article
                    className="main-story"
                    onClick={() =>openArticle({...mainStory,time: '3 hours ago'})}
                  >

                    <div className="story-image main-story-image">
                      <span>KOOGLE NEWS</span>
                    </div>

                    <p className="story-source">
                        {mainStory.source}
                    </p>

                    <h3>
                        {mainStory.title}
                    </h3>

                    <p className="story-time">
                      3 hours ago
                    </p>

                  </article>

                  {/* Related stories */}
                  <div className="related-stories">

                    {filteredStories.map((story, index) => (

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

                </div>

                {/* Extra headlines */}
                {expandedSections.moreHeadlines && (

                  <div className="extra-headlines">

                    {extraStories.map((story, index) => (

                      <article className="related-story" key={index} onClick={() => openArticle(story)}>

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

              </>

            )}

          </section>

          {/* Right sidebar */}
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

                  <article className="sidebar-story" key={index} onClick={() => openArticle(story)}>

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
                Picks for you

                <span className="material-symbols-outlined">
                  {expandedSections.picks
                    ? 'expand_less'
                    : 'chevron_right'}
                </span>

              </button>

              {expandedSections.picks && (

                filteredPicks.map((story, index) => (

                  <article className="sidebar-story" key={index} onClick={() => openArticle(story)}>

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

        </div>

      </main>

    </div>
  )
}

export default News
