export default function Header() {
  return (
    <header className="header">
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="contact-info">
              <span>
                <i className="fas fa-phone"></i> +7 (999) 123-45-67
              </span>
              <span>
                <i className="fas fa-envelope"></i> info@shop.ru
              </span>
            </div>
            <div className="top-links">
              <a href="#">
                <i className="fas fa-heart"></i> Избранное
              </a>
              <a href="#">
                <i className="fas fa-user"></i> Личный кабинет
              </a>
              <a href="#">
                <i className="fas fa-question-circle"></i> Помощь
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="main-header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <a href="/">
                <i className="fas fa-shopping-bag"></i>
                <span>TechStore</span>
              </a>
            </div>

            <div className="search-bar">
              <form className="search-form">
                <input
                  type="text"
                  placeholder="Поиск товаров..."
                  className="search-input"
                />
                <button type="submit" className="search-btn">
                  <i className="fas fa-search"></i>
                </button>
              </form>
            </div>

            <div className="header-actions">
              <div className="action-item">
                <a href="#" className="action-link">
                  <i className="fas fa-user"></i>
                  <span>Войти</span>
                </a>
              </div>

              <div className="action-item">
                <a href="#" className="action-link">
                  <i className="fas fa-heart"></i>
                  <span>Избранное</span>
                  <span className="badge">3</span>
                </a>
              </div>

              <div className="action-item">
                <a href="#" className="action-link cart-link">
                  <i className="fas fa-shopping-cart"></i>
                  <span>Корзина</span>
                  <span className="badge">2</span>
                  <span className="cart-total">15 890 ₽</span>
                </a>
              </div>
            </div>

            <button className="mobile-menu-btn">
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </div>

      <nav className="main-nav">
        <div className="container">
          <ul className="nav-menu">
            <li className="nav-item">
              <a href="#" className="nav-link">
                Каталог товаров
              </a>
              <button className="nav-toggle">
                <i className="fas fa-chevron-down"></i>
              </button>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                Акции
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                Новинки
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                Бренды
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                Доставка
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                Оплата
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                Контакты
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
