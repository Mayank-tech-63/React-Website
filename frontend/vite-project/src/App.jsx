import Navbar from './components/Navbar'
import About from './components/About'
import Login from './components/Login'
import Logout from './components/Logout'
import Contact from './components/contact'
import Home from './components/Home'
const App = () => {
  return (
    <>
      <Navbar />
      <Login />
      <Logout />
      <Home />
      <About />
      <Contact />
    </>
  )
}

export default App