function Footer() {

    const currentYear = new Date().getFullYear();

    return (

        <footer className="footer">

            <p>© {currentYear} Movie Explorer. All Rights Reserved.</p>

            <p>Developed using React & OMDb API 🎬</p>

        </footer>

    );

}

export default Footer;