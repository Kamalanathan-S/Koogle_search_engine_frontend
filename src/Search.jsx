
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import AppsMenu from './components/AppsMenu'
import AccountMenu from './components/AccountMenu'
import './Search.css'

function Search() {

  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const query = searchParams.get('q') || ''

  const [searchText, setSearchText] = useState(query)

  const results = [
    {
      title: 'Introduction to Machine Learning',
      url: 'https://example.com/ml',
      description: 'Learn the fundamentals of machine learning and understand how machines learn from data.'
    },
    {
      title: 'Machine Learning Basics',
      url: 'https://example.com/ml-basics',
      description: 'Understand basic machine learning concepts, algorithms and applications.'
    },
    {
      title: 'Python Programming',
      url: 'https://example.com/python',
      description: 'Learn Python programming from the beginning with simple examples.'
    },
    {
      title: 'Java Programming',
      url: 'https://example.com/java',
      description: 'Explore Java programming concepts and object-oriented programming.'
    },
    {
      title: 'Deep Learning Tutorial',
      url: 'https://example.com/deep-learning',
      description: 'Discover neural networks and deep learning techniques.'
    }
  ]

  const filteredResults = results.filter((result) =>
    (
      result.title + ' ' + result.description
    ).toLowerCase().includes(query.toLowerCase())
  )

  function handleSearch(e) {
    e.preventDefault()

    const newQuery = searchText.trim()

    if (newQuery === '') {
      return
    }

    setSearchParams({ q: newQuery })
  }

  return (
    <div className="search-page">

      {/* Top header */}
      <header className="results-header">

        {/* KOOGLE logo */}
        <h1 className="results-logo" onClick={() => navigate('/')}>
          <span className="rcolor">K</span>
          <span className="ycolor">O</span>
          <span className="bcolor">O</span>
          <span className="gcolor">G</span>
          <span className="pcolor">L</span>
          <span className="wcolor">E</span>
        </h1>

        {/* Search form */}
        <form className="results-search-form" onSubmit={handleSearch}>

          <input
            type="text"
            className="results-search-input"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search KOOGLE"
          />

          <button type="submit" className="results-search-button">
            <span className="material-symbols-outlined">
              search
            </span>
          </button>

        </form>

        {/* Apps and Account */}
        <div className="results-nav">
          <AppsMenu />
          <AccountMenu />
        </div>

      </header>

      {/* Search categories */}
      <nav className="results-categories">

        <button className="category-item active">
          All
        </button>

        <button
          className="category-item"
          onClick={() => navigate('/images')}
        >
          Images
        </button>

        <button
          className="category-item"
          onClick={() => navigate('/news')}
        >
          News
        </button>

      </nav>

      {/* Search results */}
      <main className="results-content">

        <p className="results-query">
          Search results for: <strong>{query}</strong>
        </p>

        {query.trim() === '' ? (
          <p>Enter something to search KOOGLE.</p>
        ) : filteredResults.length > 0 ? (

          filteredResults.map((result, index) => (

            <article className="result-item" key={index}>

              <p className="result-url">
                {result.url}
              </p>

              <h2 className="result-title">
                <a href={result.url}>
                  {result.title}
                </a>
              </h2>

              <p className="result-description">
                {result.description}
              </p>

            </article>

          ))

        ) : (

          <p className="no-results">
            No results found for "{query}".
          </p>

        )}

      </main>

    </div>
  )
}

export default Search
