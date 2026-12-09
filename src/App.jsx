
import './App.css'
import { useState } from 'react'
function App(){
  const [searchText,setSearchText]=useState('')
  const [submittedQuery,setSubmittedQuery]=useState('')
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
  return(
    <div className='container'>
      <div className="top-nav">
      <a href="#">Gmail</a>
      <a href='#'>Images</a>
      <button className='nav-icon'>
        <span className='material-symbols-outlined'>apps</span>
      </button>
      <button className='profile-button'>K</button>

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
  <div className="shortcut">
    <div className="shortcut-icon">+</div>
    <p>Add shortcut</p>
  </div>
</div>
    
    </div>
  )
}

export default App
