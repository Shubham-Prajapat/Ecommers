import React from 'react';
import { NavLink } from 'react-router-dom';

const Headerdrawermenu = ({ isOpen, toggleDrawer }) => {
  return (
    <>
      {/* Drawer */}
      <div className={`header-drawer-section ${isOpen ? 'open' : ''}`}>
        <div className='cross_cancel' onClick={toggleDrawer}>
            <span className='cross1'></span>
            <span className='cross2'></span>
        </div>
        <nav className='drawer-navigation'>
          <ul>
            <li>
              <NavLink to="/" onClick={toggleDrawer}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={toggleDrawer}>About</NavLink>
            </li>
            <li>
              <NavLink to="/service" onClick={toggleDrawer}>Service</NavLink>
            </li>
            <li>
              <NavLink to="/faq" onClick={toggleDrawer}>Faq</NavLink>
            </li>
          </ul>
        </nav>
      </div>

      {/* Overlay */}
      {isOpen && <div className="drawer-overlay" onClick={toggleDrawer}></div>}
    </>
  );
};

export default Headerdrawermenu;