import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import LandingPage from './page/LandingPage'
import ResumeGeneratorPage from './page/ResumeGeneratorPage'
import History from './page/History'
import PageNotFound from './page/PageNotFound'
import Form from './components/Form'



function App() {

  return (
    <>
      <Header/>
      
        <Routes>
          <Route path='/' element={<LandingPage/>} />
          <Route path='/ResumeGeneratorPage' element={<ResumeGeneratorPage/>} />
          <Route path='/Form' element={<Form/>}/>
          <Route path='/History' element={<History/>} />
          <Route  path='*'element={<PageNotFound/>} />
        </Routes>
      <Footer/>
    </>
  )
}

export default App
