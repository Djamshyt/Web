import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-dark text-white mt-auto py-4">
    <Container>
      <Row>
        <Col md={4} className="mb-3">
          <h5>РВД-Маркет</h5>
          <p className="text-muted small mb-0">
            Рукава высокого давления, фитинги и комплектующие для гидравлических систем.
          </p>
        </Col>
        <Col md={4} className="mb-3">
          <h6>Разделы</h6>
          <ul className="list-unstyled small">
            <li><Link to="/catalog" className="text-decoration-none text-light">Каталог</Link></li>
            <li><Link to="/about" className="text-decoration-none text-light">О компании</Link></li>
            <li><Link to="/contacts" className="text-decoration-none text-light">Контакты</Link></li>
          </ul>
        </Col>
        <Col md={4} className="mb-3">
          <h6>Контакты</h6>
          <p className="small mb-1">📞 +7 (___) ___-__-__</p>
          <p className="small mb-1">✉️ info@rvd-market.ru</p>
          <p className="small mb-0">📍 г. Город, ул. Улица, д. 1</p>
        </Col>
      </Row>
      <hr className="border-secondary" />
      <div className="text-center text-muted small">
        © {new Date().getFullYear()} РВД-Маркет. Все права защищены.
      </div>
    </Container>
  </footer>
);

export default Footer;