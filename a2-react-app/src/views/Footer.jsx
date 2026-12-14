import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer>
            <div>
                <p>Link to links</p>
                <Link to="/">Link to github</Link>
            </div>
            <div>
                <p>Copyright © 2026 - All right reserved by MewMew</p>
            </div>
        </footer>
    );
}

export default Footer;