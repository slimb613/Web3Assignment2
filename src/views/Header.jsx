import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <header>
            <div className="flex items-center gap-4">
                <img src="logo.png" alt="Logo" className="w-20 h-20" />
                <nav className="navbar flex items-center gap-2 ">
                    <Link to="/" className="card place-items-center">Home</Link>
                    <div className="divider divider-horizontal" />
                    <Link to="/browse" className="card place-items-center">Browse</Link>
                    <div className="divider divider-horizontal" />
                    <Link to="/about" className="card place-items-center">About</Link>
                    <Link to="/cart" className="btn">Cart</Link>
                    <span className="badge">Qty</span>
                </nav>
            </div>
        </header>
    );
}

export default Header;