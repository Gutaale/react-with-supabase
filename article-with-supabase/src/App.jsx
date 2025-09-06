import React from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Article from './pages/Article'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import Articles from './pages/Articles'
import Header from './components/Header'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      {/* header */}
      <Header />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='articles' element={<Articles />} />
          <Route path='article/:id' element={<Article />} />
          {/* unauthenticated users redirect to the home */}
          <Route path='signin' element={<SignIn/>} />
          <Route path='signup' element={<SignUp />} />
        </Routes>
      </main>
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App