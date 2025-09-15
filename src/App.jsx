import './App.css'
import MultiPartForm from './Components/Form/Multi-Step-Form'
import {ToastContainer} from 'react-toastify'

function App() {
  return (
    <>
    <MultiPartForm/>
     <ToastContainer position="top-right" autoClose={5000}/>
    </>
  )
}

export default App
