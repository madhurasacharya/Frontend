import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Code from './components/Code'
import Dog from './components/Dog'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import View from './page/View'
import Form from './components/Form'
import Add from './page/Add'
import Edit from './page/Edit'
import { ToastContainer, toast } from 'react-toastify';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <ToastContainer />
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<View/>}/>       
          <Route path="/add" element={<Add/>}/>   
          <Route path="/edit/:id" element={<Edit/>}/>   
          </Routes>
            </BrowserRouter>
      </div>
    </>
  )
}

export default App
