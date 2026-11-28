function Header({ platform, count }) {
    return (
        <header className="header">
            <h1 className="headerlogo">{platform}</h1>
            <p className="headercount">{count}סדרות בקטלוג</p>
        </header>
    );
}

export default Header;