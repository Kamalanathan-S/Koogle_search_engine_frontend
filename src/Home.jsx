
import './App.css'
import AppsMenu from './components/AppsMenu'
import AccountMenu from './components/AccountMenu'
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const [showShortcutForm, setShowShortcutForm] = useState(false)
  const [shortcutName, setShortcutName] = useState('')
  const [shortcutUrl, setShortcutUrl] = useState('')

  const [showAttachMenu, setShowAttachMenu] = useState(false)
  const [shortcuts, setShortcuts] = useState([])

  const recognitionRef = useRef(null)

  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()

  const fileInputRef = useRef(null)
  const imageInputRef = useRef(null)
  const attachMenuRef = useRef(null)
  const attachButtonRef = useRef(null)

  const [selectedFile, setSelectedFile] = useState('')
  const [selectedImage, setSelectedImage] = useState('')

  const [isListening, setIsListening] = useState(false)
  const [voiceError, setVoiceError] = useState('')

  const [showLens, setShowLens] = useState(false)
  const [lensImage, setLensImage] = useState('')

  const [showAiMode, setShowAiMode] = useState(false)
  const [aiQuery, setAiQuery] = useState('')
  const [submittedAiQuery, setSubmittedAiQuery] = useState('')

  const lensImageInputRef = useRef(null)


 useEffect(() => {
  function handleClickOutside(event) {
    const clickedInsideMenu =
      attachMenuRef.current &&
      attachMenuRef.current.contains(event.target)

    const clickedAttachButton =
      attachButtonRef.current &&
      attachButtonRef.current.contains(event.target)

    if (!clickedInsideMenu && !clickedAttachButton) {
      setShowAttachMenu(false)
    }
  }

  if (showAttachMenu) {
    document.addEventListener('mousedown', handleClickOutside)
  }

  return () => {
    document.removeEventListener('mousedown', handleClickOutside)
  }
}, [showAttachMenu])
  // Voice search

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setVoiceError('Voice search is not supported in this browser.')
      return
    }

    const recognition = new SpeechRecognition()

    recognitionRef.current = recognition

    recognition.lang = 'en-IN'
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onstart = () => {
      setIsListening(true)
      setVoiceError('')
    }

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript
      setSearchText(spokenText)
    }

    recognition.onerror = () => {
      setVoiceError('Voice search could not start. Please try again.')
      setIsListening(false)
      recognitionRef.current = null
    }

    recognition.onend = () => {
      setIsListening(false)
      recognitionRef.current = null
    }

    recognition.start()
  }

  // Close voice search
  const closeVoiceSearch = () => {
    if (recognitionRef.current) {
      recognitionRef.current.abort()
      recognitionRef.current = null
    }

    setIsListening(false)
  }

  // Handle Lens image selection
  const handleLensImageChange = (e) => {
    const file = e.target.files[0]

    if (file) {
      const reader = new FileReader()

      reader.onload = () => {
        setLensImage(reader.result)
      }

      reader.readAsDataURL(file)
    }

    e.target.value = ''
  }

  // Handle AI Mode submission
  const handleAiSubmit = (e) => {
    e.preventDefault()

    if (aiQuery.trim() === '') {
      return
    }

    setSubmittedAiQuery(aiQuery.trim())
  }

  // Homepage search submission
  function handleSubmit(e) {
    e.preventDefault()

    const query = searchText.trim()

    if (query === '') {
      return
    }

    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  // Add shortcut
  function handleAddShortcut(e) {
    e.preventDefault()

    if (shortcutName.trim() === '' || shortcutUrl.trim() === '') {
      return
    }

    const formattedUrl =
      shortcutUrl.startsWith('http://') ||
      shortcutUrl.startsWith('https://')
        ? shortcutUrl
        : `https://${shortcutUrl}`

    setShortcuts((previousShortcuts) => [
      ...previousShortcuts,
      {
        name: shortcutName,
        url: formattedUrl
      }
    ])

    setShortcutName('')
    setShortcutUrl('')
    setShowShortcutForm(false)
  }

  return (
    <div className="container">

      <div className="top-nav">

        <a
          href="https://mail.google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Gmail
        </a>

        <button
          className="nav-text-button"
          onClick={() => navigate('/images')}
        >
          Images
        </button>

        <AppsMenu />
        <AccountMenu />

      </div>

      {/* KOOGLE logo */}
      <h1 className="logo">
        <b>
          <span className="rcolor">K</span>
          <span className="ycolor">O</span>
          <span className="bcolor">O</span>
          <span className="gcolor">G</span>
          <span className="pcolor">L</span>
          <span className="wcolor">E</span>
        </b>
      </h1>

      {/* Main search form */}
      <form className="search-container" onSubmit={handleSubmit}>

        {/* Add attachment button */}
        <button
  type="button"
  className="icon-button"
  ref={attachButtonRef}
  aria-label="Add"
  aria-expanded={showAttachMenu}
  onClick={() => setShowAttachMenu(!showAttachMenu)}
>
          <span className="material-symbols-outlined">add</span>
        </button>

        {/* Attachment menu */}
        {showAttachMenu && (
          <div className="attach-menu" ref={attachMenuRef}>

            <button
              type="button"
              className="attach-menu-item"
              onClick={() => fileInputRef.current.click()}
            >
              <span className="material-symbols-outlined">
                upload_file
              </span>
              Upload a file
            </button>

            <button
              type="button"
              className="attach-menu-item"
              onClick={() => imageInputRef.current.click()}
            >
              <span className="material-symbols-outlined">
                image
              </span>
              Add an image
            </button>

            {/* File picker for all file types */}
            <input
              type="file"
              ref={fileInputRef}
              hidden
              onChange={(e) => {
                const file = e.target.files[0]

                if (file) {
                  setSelectedFile(file.name)
                  setShowAttachMenu(false)
                }

                e.target.value = ''
              }}
            />

            {/* File picker for images only */}
            <input
              type="file"
              accept="image/*"
              ref={imageInputRef}
              hidden
              onChange={(e) => {
                const file = e.target.files[0]

                if (file) {
                  setSelectedImage(file.name)
                  setShowAttachMenu(false)
                }

                e.target.value = ''
              }}
            />

          </div>
        )}

        {/* Search input */}
        <input
          className="search-box"
          type="text"
          name="search"
          placeholder="Ask Joogle"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        {/* Voice search */}
        <button
          type="button"
          className="icon-button"
          aria-label="Voice search"
          onClick={handleVoiceSearch}
        >
          <span className="material-symbols-outlined">
            mic
          </span>
        </button>

        {/* KOOGLE Lens */}
        <button
          type="button"
          className="icon-button"
          aria-label="Google Lens"
          onClick={() => setShowLens(true)}
        >
          <span className="material-symbols-outlined">
            photo_camera
          </span>
        </button>

        {/* AI Mode */}
        <button
          type="button"
          className="ai-button"
          onClick={() => setShowAiMode(true)}
        >
          <span className="material-symbols-outlined">
            auto_awesome
          </span>
          AI Mode
        </button>

      </form>

      {/* Voice status */}
      {isListening && (
        <p className="voice-status">
          Listening... Speak now.
        </p>
      )}

      {voiceError && (
        <p className="voice-status">
          {voiceError}
        </p>
      )}

      {/* Selected attachment names */}
      {selectedFile && (
        <p className="selected-file">
          Selected file: {selectedFile}
        </p>
      )}

      {selectedImage && (
        <p className="selected-file">
          Selected image: {selectedImage}
        </p>
      )}

      {/* Shortcuts */}
      <div className="shortcut-container">

        {shortcuts.map((shortcut, index) => (
          <a
            className="shortcut"
            key={index}
            href={shortcut.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="shortcut-icon">
              {shortcut.name.charAt(0).toUpperCase()}
            </div>

            <p>{shortcut.name}</p>
          </a>
        ))}

        <button
          type="button"
          className="shortcut"
          onClick={() => setShowShortcutForm(true)}
        >
          <div className="shortcut-icon">+</div>
          <p>Add shortcut</p>
        </button>

      </div>

      {/* Add shortcut dialog */}
      {showShortcutForm && (
        <div
          className="shortcut-overlay"
          onClick={() => setShowShortcutForm(false)}
        >
          <div
            className="shortcut-dialog"
            onClick={(e) => e.stopPropagation()}
          >

            <h2>Add shortcut</h2>

            <form onSubmit={handleAddShortcut}>

              <input
                type="text"
                placeholder="Name"
                value={shortcutName}
                onChange={(e) => setShortcutName(e.target.value)}
              />

              <input
                type="text"
                placeholder="URL"
                value={shortcutUrl}
                onChange={(e) => setShortcutUrl(e.target.value)}
              />

              <div className="shortcut-actions">

                <button
                  type="button"
                  onClick={() => setShowShortcutForm(false)}
                >
                  Cancel
                </button>

                <button type="submit">
                  Add
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

      {/* Voice search overlay */}
      {isListening && (
        <div className="voice-overlay">

          <button
            type="button"
            className="voice-close"
            onClick={closeVoiceSearch}
            aria-label="Close voice search"
          >
            ×
          </button>

          <div className="voice-content">

            <p className="voice-listening-text">
              Listening...
            </p>

            <div className="voice-mic-circle">
              <span className="material-symbols-outlined">
                mic
              </span>
            </div>

          </div>

        </div>
      )}

      {/* KOOGLE Lens overlay */}
      {showLens && (
        <div className="lens-overlay">

          <div className="lens-header">

            <h2>KOOGLE Lens</h2>

            <button
              type="button"
              className="lens-close"
              onClick={() => {
                setShowLens(false)
                setLensImage('')
              }}
            >
              ×
            </button>

          </div>

          <div className="lens-content">

            <span className="material-symbols-outlined lens-icon">
              photo_camera
            </span>

            <h2>Search what you see</h2>

            <p>
              Upload an image to search for information about it.
            </p>

            <button
              type="button"
              className="lens-upload-button"
              onClick={() => lensImageInputRef.current.click()}
            >
              <span className="material-symbols-outlined">
                upload_file
              </span>
              Upload an image
            </button>

            <input
              type="file"
              accept="image/*"
              ref={lensImageInputRef}
              hidden
              onChange={handleLensImageChange}
            />

            {lensImage && (
              <div className="lens-preview">

                <img
                  src={lensImage}
                  alt="Selected for KOOGLE Lens"
                />

                <p>Image selected successfully</p>

              </div>
            )}

          </div>

        </div>
      )}

      {/* AI Mode overlay */}
      {showAiMode && (
        <div className="ai-mode-overlay">

          <div className="ai-mode-header">

            <h2>KOOGLE AI Mode</h2>

            <button
              type="button"
              className="ai-mode-close"
              onClick={() => {
                setShowAiMode(false)
                setAiQuery('')
                setSubmittedAiQuery('')
              }}
            >
              ×
            </button>

          </div>

          <div className="ai-mode-content">

            <h1>Ask anything</h1>

            <p>
              Explore questions and discover information with KOOGLE AI.
            </p>

            <form
              className="ai-mode-form"
              onSubmit={handleAiSubmit}
            >

              <input
                type="text"
                placeholder="Ask KOOGLE anything..."
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
              />

              <button type="submit">
                <span className="material-symbols-outlined">
                  arrow_forward
                </span>
              </button>

            </form>

            {submittedAiQuery && (
              <div className="ai-question-result">

                <h3>Your question</h3>

                <p>{submittedAiQuery}</p>

                <p className="ai-coming-soon">
                  AI responses will be available when the backend is connected.
                </p>

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  )
}

export default Home
