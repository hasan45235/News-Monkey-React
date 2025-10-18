import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {

  let location = useLocation()
  
  useEffect(()=>{
    
    
     
  },[location])


  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            News Monkey
          </Link>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === "/home" ? "active" : ""}`}  to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item dropdown">
                <Link  className={`nav-link ${location.pathname === "/home" ? "active" : ""} dropdown-toggle`}  to="/News" role="button" data-bs-toggle="dropdown" aria-expanded="false">News</Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/general">All</Link></li>
                  <li><Link className="dropdown-item" to="/business">Business</Link></li>
                  <li><Link className="dropdown-item" to="/health">Health</Link></li>
                  <li><Link className="dropdown-item" to="/sports">Sports </Link></li>
                  <li><Link className="dropdown-item" to="/technology">Technology </Link></li>
                  <li><Link className="dropdown-item" to="/science">Science </Link></li>
                  <li><Link className="dropdown-item" to="/entertainment">Entertainment </Link></li>
                </ul>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === "/home" ? "active" : ""} `} to="/About">
                  About
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
