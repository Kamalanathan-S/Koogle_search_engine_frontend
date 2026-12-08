
import './App.css'
function App(){
  return(
    <div className='container'>
      <div className="top-nav">
      <a href="#">Gmail</a>
      <a href='#'>Images</a>
      <button className='nav-icon'>
        <spam className='material-symbols-outlined'>apps</spam>
      </button>
      <button className='profile-button'>K</button>

  </div>
    <h1 className='logo'><b>
      <spam className='rcolor'>K</spam>
      <spam className='ycolor'>O</spam>
      <spam className='bcolor'>O</spam>
      <spam className='gcolor'>G</spam>
      <spam className='pcolor'>L</spam>
      <spam className='wcolor'>E</spam>
      </b></h1>
      
<div className="search-container">

  <button type="button" className="icon-button" aria-label="Add">
    <span className="material-symbols-outlined">add</span>
  </button>

  <input
    className="search-box"
    type="text"
    name="search"
    placeholder="Ask Joogle"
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

</div>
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
