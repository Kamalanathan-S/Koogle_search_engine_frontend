
import './Article.css'
import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import AppsMenu from './components/AppsMenu'
import AccountMenu from './components/AccountMenu'

function getSavedArticles() {
  try {
    return JSON.parse(localStorage.getItem('koogleSavedArticles') || '[]')
  } catch {
    return []
  }
}

function Article() {
  const navigate = useNavigate()
  const location = useLocation()

  const article = location.state?.article

  const [isSaved, setIsSaved] = useState(() => {
    if (!article) return false

    const savedArticles = getSavedArticles()

    return savedArticles.some(
      (saved) =>
        saved.title === article.title &&
        saved.source === article.source
    )
  })

  const [shareMessage, setShareMessage] = useState('')

  // Automatically clear the share notification.
  useEffect(() => {
    if (!shareMessage) return

    const timer = setTimeout(() => {
      setShareMessage('')
    }, 3000)

    return () => clearTimeout(timer)
  }, [shareMessage])

  // If someone opens this page without selecting an article.
  if (!article) {
    return (
      <div className="article-page">
        <button
          type="button"
          onClick={() => navigate('/news')}
        >
          ← Back to News
        </button>

        <h2>Article not found</h2>
        <p>Please select a news story from KOOGLE News.</p>
      </div>
    )
  }

  function handleSave() {
    const savedArticles = getSavedArticles()

    const alreadySaved = savedArticles.some(
      (saved) =>
        saved.title === article.title &&
        saved.source === article.source
    )

    if (alreadySaved) {
      const updatedArticles = savedArticles.filter(
        (saved) =>
          !(
            saved.title === article.title &&
            saved.source === article.source
          )
      )

      localStorage.setItem(
        'koogleSavedArticles',
        JSON.stringify(updatedArticles)
      )

      setIsSaved(false)
    } else {
      savedArticles.push(article)

      localStorage.setItem(
        'koogleSavedArticles',
        JSON.stringify(savedArticles)
      )

      setIsSaved(true)
    }
  }

  async function handleShare() {
    const shareData = {
      title: article.title,
      text: `${article.title} - ${article.source}`,
      url: window.location.href
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        setShareMessage('Article shared successfully!')
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(
          `${shareData.text}\n${shareData.url}`
        )

        setShareMessage('Article link copied to clipboard!')
      } else {
        setShareMessage('Sharing is not supported in this browser.')
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        setShareMessage('Unable to share this article. Please try again.')
      }
    }
  }

  return (
    <div className="article-page">

      {/* Header */}
      <header className="article-header">

        <div className="article-logo">
          <span className="logo-k">K</span>
          <span className="logo-o1">O</span>
          <span className="logo-o2">O</span>
          <span className="logo-g">G</span>
          <span className="logo-l">L</span>
          <span className="logo-e">E</span>
          <span className="article-logo-text">News</span>
        </div>

        <div className="article-header-right">
          <AppsMenu />
          <AccountMenu />
        </div>

      </header>

      {/* Article content */}
      <main className="article-content">

        <button
          type="button"
          className="back-to-news"
          onClick={() => navigate('/news')}
        >
          ← Back to News
        </button>

        <article className="article-body">

          <p className="article-source">
            {article.source}
          </p>

          <h1>{article.title}</h1>

          <p className="article-time">
            {article.time}
          </p>

          {/* Article actions */}
          <div className="article-actions">

            <button
              type="button"
              className="article-share-button"
              onClick={handleShare}
            >
              <span className="material-symbols-outlined">
                share
              </span>
              Share
            </button>

            <button
              type="button"
              className={`article-save-button ${isSaved ? 'saved' : ''}`}
              onClick={handleSave}
            >
              <span className="material-symbols-outlined">
                {isSaved ? 'bookmark' : 'bookmark_border'}
              </span>
              {isSaved ? 'Saved' : 'Save'}
            </button>

          </div>

          {/* Share feedback */}
          {shareMessage && (
            <p
              className="article-share-feedback"
              role="status"
              style={{
                color: '#81c995',
                fontSize: '14px',
                marginTop: '12px'
              }}
            >
              {shareMessage}
            </p>
          )}

          <div className="article-image">
            <span className="material-symbols-outlined">
              newspaper
            </span>
          </div>

          <p className="article-description">
            This is a preview of the selected news article on KOOGLE News.
            More information and complete article content will be available
            when we connect the news data source.
          </p>

          <p className="article-description">
            KOOGLE News brings together updates from different categories
            so readers can explore important stories in one place.
          </p>

        </article>

      </main>

    </div>
  )
}

export default Article
