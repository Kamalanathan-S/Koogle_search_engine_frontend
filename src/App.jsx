
import { Routes, Route } from 'react-router-dom'

import Home from './Home'
import Search from './Search'
import News from './News'
import Images from './Images'
import SearchConsole from './SearchConsole'
import Article from './Article'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/news" element={<News />} />
      <Route path="/images" element={<Images />} />
      <Route path="/search-console" element={<SearchConsole />} />
      <Route path="/article" element={<Article />} />
    </Routes>
  )
}

export default App
