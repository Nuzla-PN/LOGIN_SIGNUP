//2
import { BrowserRouter,Routes, Route} from 'react-router-dom'
import Login from './Pages/Login.jsx'
import Register from './Pages/Register.jsx'
import Welcome from './Pages/welcome.jsx'

function App() {
  return (
      <BrowserRouter>
      <Routes>
        <Route path = "/" element = {<Login/>}/>
        <Route path = "/RegisterPage" element = {<Register/>}/>
        <Route path = "/welcomePage"  element = {<Welcome/>}/>
      </Routes>
      </BrowserRouter>
  )
}
export default App
