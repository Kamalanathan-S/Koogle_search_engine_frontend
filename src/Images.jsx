
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Images.css'



const sampleImages = [
  {
    id: 1,
    title: 'Nature landscape',
    url: 'https://picsum.photos/seed/nature1/400/300',
    category: 'Nature'
  },
  {
    id: 2,
    title: 'Beautiful scenery',
    url: 'https://picsum.photos/seed/nature2/400/300',
    category: 'Nature'
  },
  {
    id: 3,
    title: 'Forest',
    url: 'https://picsum.photos/seed/nature3/400/300',
    category: 'Nature'
  },
  {
    id: 4,
    title: 'Animals',
    url: 'https://picsum.photos/seed/animals1/400/300',
    category: 'Animals'
  },
  {
    id: 5,
    title: 'Technology',
    url: 'https://picsum.photos/seed/tech1/400/300',
    category: 'Technology'
  },
  {
    id: 6,
    title: 'Cars',
    url: 'https://picsum.photos/seed/cars1/400/300',
    category: 'Cars'
  }
]



function Images() {
  const navigate = useNavigate()

  const [searchText, setSearchText] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = ['All', 'Nature', 'Animals', 'Technology', 'Cars']
  const [uploadedImage, setUploadedImage] = useState('')
  const [selectedImage, setSelectedImage] = useState(null)

const filteredImages = sampleImages.filter((image) => {
  return selectedCategory === 'All' || image.category === selectedCategory
})

  function handleSubmit(e) {
    e.preventDefault()

    if (searchText.trim() === '') {
      return
    }

    setSubmittedQuery(searchText)
  }
  function handleImageUpload(e) {
  const file = e.target.files[0]

  if (file) {
    setUploadedImage(URL.createObjectURL(file))
  }
}

  return (
    <div className="images-page">

      {/* Header */}
      <header className="images-header">
  <button onClick={() => navigate('/')}>
    Back to Search
  </button>
</header>

<h2 className="images-logo">
  <span className="rcolor">K</span>
  <span className="bcolor">O</span>
  <span className="ycolor">O</span>
  <span className="gcolor">G</span>
  <span className="rcolor">L</span>
  <span className="bcolor">E</span>
  <span className="images-label">Images</span>
</h2>

      {/* Search section */}
      <form className="images-search" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search images"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <label className="upload-button">
  <span className="material-symbols-outlined">add_photo_alternate</span>
            

        <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            hidden
        />
    </label>
    

        <button type="submit">
          <span className="material-symbols-outlined">
            search
          </span>
        </button>
      </form>
      {uploadedImage !== '' && (
  <div className="uploaded-preview">
    <h3>Uploaded Image</h3>
    <img src={uploadedImage} alt="Uploaded preview" />
  </div>
)}

      {/* Results heading */}
      {submittedQuery !== '' && (
        <h3 className="images-result-heading">
          Images for: {submittedQuery}
        </h3>
      )}

{submittedQuery !== '' && (
  <div className="image-grid">
    {filteredImages.map((image) => (
      <div
  className="image-card"
  key={image.id}
  onClick={() => setSelectedImage(image)}
>
  <img src={image.url} alt={image.title} />
  <p>{image.title}</p>
</div>
    ))}
    {selectedImage && (
  <div
    className="image-preview-overlay"
    onClick={() => setSelectedImage(null)}
  >
    <div
      className="image-preview-box"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="close-preview"
        onClick={() => setSelectedImage(null)}
      >
        ×
      </button>

      <img
        src={selectedImage.url}
        alt={selectedImage.title}
      />

      <h3>{selectedImage.title}</h3>
    </div>
  </div>
)}
  </div>
)}


{submittedQuery !== '' && (
  <div className="image-categories">
    {categories.map((category) => (
      <button
        key={category}
        className={selectedCategory === category ? 'active-category' : ''}
        onClick={() => setSelectedCategory(category)}
      >
        {category}
      </button>
    ))}
  </div>
)}




    </div>
  )
}

export default Images
