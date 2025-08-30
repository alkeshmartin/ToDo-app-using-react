import { Route, Routes } from 'react-router-dom'
import './App.css'
import MainHome from './pages/MainHome'
import MainHeader from './components/MainHeader'

function App() {

  return (
    <>
      <MainHeader/>
      <Routes>
        <Route path='/' element={<MainHome/>}/>
      </Routes>
    </>
  )
}

export default App
