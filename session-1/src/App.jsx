import './App.css'
import { NavLink, Outlet } from 'react-router-dom'

function App() {
  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <NavLink to="/" end>Anime Hub</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default App