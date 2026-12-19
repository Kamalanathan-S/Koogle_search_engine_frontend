import { Routes, Route } from 'react-router-dom'

import Home from './Home'
import Search from './Search'
import News from './News'
import Images from './Images'
import SearchConsole from './SearchConsole'
import Article from './Article'
import SavedArticles from './SavedArticles'
import Account from './Account'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/news" element={<News />} />
      <Route path="/images" element={<Images />} />
      <Route path="/search-console" element={<SearchConsole />} />
      <Route path="/article" element={<Article />} />
      <Route path="/saved-articles" element={<SavedArticles />} />
      <Route path="/account" element={<Account />} />
    </Routes>
  )
}

export default App