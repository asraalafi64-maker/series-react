function Header({ platform, count, savedCount = 0 }) {
  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="header__title">{platform}</h1>
        <p className="header__subtitle">
          {count} סדרות בקטלוג · ★ שמורות: {savedCount}
        </p>
      </div>
    </header>
  );
}

export default Header;