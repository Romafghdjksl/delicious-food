export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-container">
          <div className="footer-section">
            <h3>Полезные ссылки</h3>
            <ul className="footer-links">
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> Главная страница
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> О нас
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> Наши услуги
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> Портфолио
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> Блог
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> Контакты
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Наши услуги</h3>
            <ul className="footer-links">
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> Веб-разработка
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> Мобильные приложения
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> UI/UX дизайн
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> SEO-оптимизация
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> Техническая поддержка
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fas fa-chevron-right"></i> Консультации
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Контакты</h3>
            <ul className="contact-info">
              <li>
                <i className="fas fa-phone"></i>
                <span>+7 (989) 560 32 32</span>
              </li>
              <li>
                <i className="fas fa-clock"></i>
                <span>
                  Пн-Пт: 9:00-18:00
                  <br />
                  Сб-Вс: выходной
                </span>
              </li>
            </ul>
            <h3 style={{ marginTop: "25px" }}>Рассылка</h3>
            <p>Подпишитесь на нашу рассылку, чтобы получать новости и акции:</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Ваш email" required />
              <button type="submit">
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Ваша компания. Все права защищены.</p>
          <div className="payment-methods"></div>
        </div>
      </div>
    </footer>
  );
}
