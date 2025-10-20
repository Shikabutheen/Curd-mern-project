import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);   

  const toggleColour = () => {
    setIsDark(!isDark);
  };

  // Change entire body background when theme toggles
  useEffect(() => {
    document.body.style.backgroundColor = isDark ? "#121212" : "white";
    document.body.style.color = isDark ? "white" : "black";
  }, [isDark]);

  return (
    <header>
      <nav className='navbar  navbar-expand-lg' 
           style={{ backgroundColor: isDark ? "black" : "green" }}>

        <div className="container">
            <button className='navbar-toggler btn btn-outline-white' style={{background:isDark?"white":"grey"}} type="button" data-bs-toggle="collapse" data-bs-target="#btnstogle">
                <span className='navbar-toggler-icon'></span>
            </button>
          <Link to={'/'} className='navbar-brand font'>
            <i className="bi bi-cart4"></i> SHIkAz Products
          </Link>

          <div className='collapse navbar-collapse' id='btnstogle'>
            <ul className='navbar-nav ms-auto mb-2 navs d-flex gap-3'>

                <li className='nav-item'>
                    <Link to={'/create'}>  <button className='na-link btn btn-outline-light'><i className="bi bi-file-plus-fill"></i></button> </Link>
                </li>

              <li className='nav-item '>
                <button onClick={toggleColour} className="btn btn-outline-light">
                  {isDark ? <i className="bi bi-brightness-high"></i> : <i className="bi bi-moon-fill"></i>}
                </button>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar
