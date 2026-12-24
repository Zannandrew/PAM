import { NavLink } from "react-router-dom";
type HomePageProps = {
  onLivello: (percorso: string) => void;
};

export default function HomePage({onLivello}: HomePageProps) {

  return (
    <section id="center">
      <div className="hero">

        <h1 className="hero-title">PAM</h1>

        <nav className="hero-nav">

          <button type="button" onClick={() => onLivello("/facile")}>
            facile
          </button>

          <button type="button" onClick={() => onLivello("/medio")}>
            medio
          </button>

          <button type="button" onClick={() => onLivello("/difficile")}>
            difficile
          </button>

        </nav>
      </div>
    </section>
  );
}


