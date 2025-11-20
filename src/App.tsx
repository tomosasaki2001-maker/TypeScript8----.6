
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import SetName from './Pages/SetName'
import Signup from './Pages/Signup'
import Home from './Pages/Home'
import Quiz from './Pages/Quiz'
import ResultPage from './Pages/Result/ResultPage'



export default function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/setname" element={<SetName/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/' element={<Home/>}/>
        <Route path='quiz' element={<Quiz/>}/>
        <Route path='resultpage' element={<ResultPage/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}
