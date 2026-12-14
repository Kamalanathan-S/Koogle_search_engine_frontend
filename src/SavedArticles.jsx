
import './SavedArticles.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppsMenu from './components/AppsMenu'
import AccountMenu from './components/AccountMenu'

function SavedArticles() {
  const navigate = useNavigate()

  const [savedArticles, setSavedArticles] = useState(() => {
    return JSON.parse(
      localStorage.getItem('koogleSavedArticles') || '[]'
    )
  })

  function removeArticle(articleToRemove) {
    const updatedArticles = savedArticles.filter(
      (article) =>
        !(
          article.title === articleToRemove.title &&
          article.source === articleToRemove.source
        )
    )

    localStorage.setItem(
      'koogleSavedArticles',
      JSON.stringify(updatedArticles)
    )

    setSavedArticles(updatedArticles)
  }

  function openArticle(article) {
    navigate('/article', {
      state: { article }
    })
  }

  return (
    <div className="saved-page">
      <header className="saved-header">
        <div className="saved-logo">
          <span className="logo-k">K</span>
          <span className="logo-o1">O</span>
          <span className="logo-o2">O</span>
          <span className="logo-g">G</span>
          <span className="logo-l">L</span>
          <span className="logo-e">E</span>
          <span className="saved-logo-text">Saved Articles</span>
        </div>

        <div className="saved-header-right">
          <AppsMenu />
          <AccountMenu />
        </div>
      </header>

      <main className="saved-content">
        <button
          type="button"
          className="saved-back-button"
          onClick={() => navigate('/news')}
        >
          ← Back to News
        </button>

        <h1>Saved articles</h1>
        <p className="saved-subtitle">
          Your collection of saved KOOGLE News stories.
        </p>

        {savedArticles.length === 0 ? (
          <div className="saved-empty">
            <span className="material-symbols-outlined">
              bookmark_border
            </span>
            <h2>No saved articles yet</h2>
            <p>
              Articles you save will appear here.
            </p>
            <button
              type="button"
              onClick={() => navigate('/news')}
            >
              Explore KOOGLE News
            </button>
          </div>
        ) : (
          <div className="saved-articles-list">
            {savedArticles.map((article, index) => (
              <div
                className="saved-article-card"
                key={`${article.source}-${article.title}-${index}`}
              >
                <div className="saved-article-info">
                  <p className="saved-article-source">
                    {article.source}
                  </p>

                  <h2>{article.title}</h2>

                  <p className="saved-article-time">
                    {article.time}
                  </p>

                  <div className="saved-article-actions">
                    <button
                      type="button"
                      onClick={() => openArticle(article)}
                    >
                      Read article
                    </button>

                    <button
                      type="button"
                      className="saved-remove-button"
                      onClick={() => removeArticle(article)}
                    >
                      <span className="material-symbols-outlined">
                        delete_outline
                      </span>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default SavedArticles
