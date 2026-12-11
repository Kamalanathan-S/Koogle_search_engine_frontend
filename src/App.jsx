import { Routes, Route } from 'react-router-dom'

import Home from './Home'
import News from './News'
import Search from './Search'
import Images from './Images'
import SearchConsole from './SearchConsole'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/news" element={<News />} />
      <Route path="/images" element={<Images />} />
      <Route path="/search-console" element={<SearchConsole />} />
    </Routes>
  )
}

export default App