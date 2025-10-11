import Portfolio from './components/fledge'
import Navbar from './components/common/Navbar'
import { Route, Routes } from 'react-router-dom'
import Projects from './components/Core/ProjcectList'

function App() {

  return (
    <div>
      <Navbar/>
      <Routes>

      <Route path='/' element = {<Portfolio/>}/>
        
        <Route path='/projects' element = {<Projects/>} />
   

      </Routes>
    </div>
  )
}

export default App
