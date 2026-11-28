function Header({ platform, count }) {
    return (
        <header class="header">
            <h1 class="headerlogo">{platform}</h1>
            <p class="headercount">{count}סדרות בקטלוג</p>
        </header>
    );
}

export default Header;