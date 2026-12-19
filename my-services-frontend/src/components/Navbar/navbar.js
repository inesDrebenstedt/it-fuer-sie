
import './navbar.scss'

function Navbar() {
	return (
		<nav className="navbar">
			<div style={{ fontWeight: 'bold', fontSize: '1.2em' }}>
				<span>
					<a href="https://inesdrebenstedt.github.io/aboutmepage" target="_blank" rel="noopener noreferrer">
					{/*
					<img className='logo-image' style={{
						display: 'block',
						marginTop: '0.5%',
						marginLeft: '-1%',
						marginBottom: '1%',
						width: '35%',
						height: 'auto',
						objectFit: 'contain',
						position: 'relative'
					}} src={logo} alt="logo" />
					*/}
					</a>
				</span>
			</div>
			<div className="nav-links">
				<a href="#home" style={{ color: '#000000', margin: '0 15px', textDecoration: 'none' }}>Startseite</a>
				<a href="#services" style={{ color: '#000000', margin: '0 15px', textDecoration: 'none' }}>Dienstleistungen</a>
				<a href="#about" style={{ color: '#000000', margin: '0 15px', whiteSpace: 'nowrap', textDecoration: 'none' }}>Über mich</a>
				<a href="#pricing" style={{ color: '#000000', margin: '0 15px', textDecoration: 'none' }}>Preise</a>
				<a href="#contact" style={{ color: '#000000', margin: '0 15px', textDecoration: 'none' }}>Kontakt</a>
				<a href="#imprint" style={{ color: '#000000', margin: '0 15px', textDecoration: 'none' }}>Impressum</a>
			</div>
		</nav>
	);
}

export default Navbar;

