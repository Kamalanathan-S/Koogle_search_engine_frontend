
import './App.css'
import AppsMenu from './components/AppsMenu'
import AccountMenu from './components/AccountMenu'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Home(){
  const [showShortcutForm, setShowShortcutForm] = useState(false)
const [shortcutName, setShortcutName] = useState('')
const [shortcutUrl, setShortcutUrl] = useState('')
const [shortcuts, setShortcuts] = useState([])
  const [searchText,setSearchText]=useState('')
  const [submittedQuery,setSubmittedQuery]=useState('')
  const navigate = useNavigate()
  const results = [
  {
    title: "Introduction to Machine Learning",
    url: "https://example.com/ml",
    description: "Learn the fundamentals of machine learning."
  },
  {
    title: "Machine Learning Basics",
    url: "https://example.com/ml-basics",
    description: "Understand basic machine learning concepts."
  },
  {
    title: "Python Programming",
    url: "https://example.com/python",
    description: "Learn Python programming from the beginning."
  },
  {
    title: "Java Programming",
    url: "https://example.com/java",
    description: "Explore Java programming concepts."
  },
  {
    title: "Deep Learning Tutorial",
    url: "https://example.com/deep-learning",
    description: "Discover neural networks and deep learning."
  }
];
  const filteredResults = results.filter((result) =>
  result.title.toLowerCase().includes(submittedQuery.toLowerCase())
);
  function handleSubmit(e){
    e.preventDefault();
    if(searchText.trim()===''){
      return;
    }
    setSubmittedQuery(searchText)
    setSearchText('')
    console.log("SUBMIT:",searchText)
  }
  function handleAddShortcut(e) {
  e.preventDefault()

  if (shortcutName.trim() === '' || shortcutUrl.trim() === '') {
    return
  }

  const formattedUrl =
    shortcutUrl.startsWith('http://') || shortcutUrl.startsWith('https://')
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
  return(
    <div className='container'>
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
    <h1 className='logo'><b>
      <span className='rcolor'>K</span>
      <span className='ycolor'>O</span>
      <span className='bcolor'>O</span>
      <span className='gcolor'>G</span>
      <span className='pcolor'>L</span>
      <span className='wcolor'>E</span>
      </b></h1>
      
<form className="search-container" onSubmit={handleSubmit}>

  <button type="button" className="icon-button" aria-label="Add">
    <span className="material-symbols-outlined">add</span>
  </button>

  <input
    className="search-box"
    type="text"
    name="search"
    placeholder="Ask Joogle"
    value={searchText}
    onChange={(e)=>setSearchText(e.target.value)}
  />

  <button type="button" className="icon-button" aria-label="Voice search">
    <span className="material-symbols-outlined">mic</span>
  </button>

  <button type="button" className="icon-button" aria-label="Google Lens">
    <span className="material-symbols-outlined">photo_camera</span>
  </button>

  <button type="button" className="ai-button">
    <span className="material-symbols-outlined">auto_awesome</span>
    AI Mode
  </button>

</form>
  {submittedQuery!==""&&(<h2>Search results for: {submittedQuery}</h2>)}
 {submittedQuery !== "" && (
  <div>
    {filteredResults.length > 0 ? (
      filteredResults.map((result, index) => (
  <div key={index} className="result-item">
  <h3>
    <a href={result.url} className="result-title">
      {result.title}
    </a>
  </h3>

  <p className="result-url">{result.url}</p>

  <p className="result-description">{result.description}</p>
</div>
))
    ) : (
      <p>No results found.</p>
    )}
  </div>
)}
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
    
    </div>
  )
}

export default Home
