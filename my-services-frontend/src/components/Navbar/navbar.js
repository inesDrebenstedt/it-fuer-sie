
import './navbar.scss';
import { Link } from 'react-router-dom';

function Navbar() {
	return (
		<nav className="navbar" aria-label="Hauptnavigation">
			<div className="nav-links">
				<Link to="/">Startseite</Link>
				<Link to="/dienstleistungen">Dienstleistungen</Link>
				<Link to="/ueber-mich">Über mich</Link>
				<Link to="/preise">Preise</Link>
				<Link to="/kontakt">Kontakt</Link>
				<Link to="/impressum">Impressum</Link>
				<Link to="/agb">AGB</Link>
				<Link to="/aus-meinem-alltag">Aus meinem Alltag</Link>
			</div>
		</nav>
	);
}

export default Navbar;

