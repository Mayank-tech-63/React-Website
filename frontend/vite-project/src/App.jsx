import Navbar from './components/Navbar'
import About from './components/About'
import Login from './components/Login'
import Logout from './components/Logout'
import Contact from './components/contact'
const App = () => {
  return (
    <>
      <Navbar />
      <Login />
      <Logout />
      <About />
      <Contact />
    </>
  )
}

export default App