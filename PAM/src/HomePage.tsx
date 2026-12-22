import { NavLink } from "react-router-dom";

export default function HomePage() {

  return (
    <>
      <section id="center">
        <div className="hero">
          <div className="hero-title" >
        
            <h1>PAM</h1>
           </div>
        
          <nav className="hero-nav">
            <ul>
              <li><NavLink to={"facile"}> Facile </NavLink></li>
              <li><NavLink to={"medio"}> Medio </NavLink></li>
              <li><NavLink to={"difficile"}> Difficile </NavLink></li>
            </ul>
          </nav>
          
        </div>
        </section>
    </>
    )
}

