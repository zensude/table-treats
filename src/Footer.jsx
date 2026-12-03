function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                <div>
                    <p className="footer-brand">Table Treats</p>
                    <p className="footer-text">
                        Homemade savory and sweet treats for every gathering.
                    </p>
                </div>

                <nav className="footer-links">
                    <a href="#menu">Menu</a>
                    <a href="#about">About us</a>
                    <a href="#top">Back to top</a>
                </nav>
            </div>

            <p className="footer-copyright">
                © {currentYear} Table Treats. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;