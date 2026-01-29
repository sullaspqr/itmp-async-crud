import { NavLink, Routes, Route } from 'react-router-dom';
import { List } from './pages/List'
import { Single } from './pages/Single'
import { Create } from './pages/Create'
import { Mod } from './pages/Mod'
import { Del } from './pages/Del'
import './App.css'

export const App = () => {
  
  return (
    <>
                <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/">List</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/user-create">Új felhasználó</NavLink>
                </li>
              </ul>
            </div>
          </nav>
          <Routes>
            <Route path="/" element={<List />} />
            <Route path="/user-single/:userId" element={<Single />} />
            <Route path="/user-create" element={<Create />} />
            <Route path="/user-mod/:userId" element={<Mod />} />
            <Route path="/user-del/:userId" element={<Del />} />
          </Routes>
    </>
  );
}

