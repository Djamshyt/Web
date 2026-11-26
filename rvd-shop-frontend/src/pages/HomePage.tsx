import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CategoryCard from '../components/common/CategoryCard';
import { useGetCategoriesQuery } from '../features/catalog/catalogApi';

const HomePage = () => {
  //  хук для категорий
  const { data: categories, isLoading, isError } = useGetCategoriesQuery();

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header /> {/* Шапка */}
      
            <main className="flex-grow-1">
        {/* Банер (допилить) */}
        <section className="bg-primary text-white py-5">
          <Container>
            <Row className="align-items-center">
              <Col lg={8} className="mx-auto text-center">
                <h1 className="display-5 fw-bold">Рукава высокого давления и фитинги</h1>
                <p className="lead mb-4">
                  Широкий ассортимент РВД, фитингов и комплектующих для гидравлики.
                  Работаем с оптовыми и розничными клиентами. Подбор по параметрам, доставка по России.
                </p>
                <Button as={Link as any} to="/catalog" variant="light" size="lg">
                  Перейти в каталог
                </Button>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Инфа о нас */}
        <section className="py-5">
          <Container>
            <Row className="text-center g-4">
              <Col md={4}>
                <h3 className="text-primary">10+ лет</h3>
                <p className="text-muted">Опыта в поставке гидравлических компонентов</p>
              </Col>
              <Col md={4}>
                <h3 className="text-primary">5 000+</h3>
                <p className="text-muted">Позиций товара в наличии на складе</p>
              </Col>
              <Col md={4}>
                <h3 className="text-primary">24 часа</h3>
                <p className="text-muted">Среднее время отгрузки заказа</p>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Категории из бд */}
        <section className="py-5 bg-light">
          <Container>
            <h2 className="text-center mb-4">Наша продукция</h2>
            
            {isLoading && <p className="text-center">Загрузка категорий...</p>}
       
            {isError && <p className="text-center text-danger">Ошибка загрузки категорий. Проверьте бэкенд.</p>}
            
            {/* Вывод  */}
            {!isLoading && !isError && (
              <Row xs={1} md={2} lg={3} className="g-4">
                {categories?.map((category) => (
                  <Col key={category.id}>
                    <CategoryCard category={category} />
                  </Col>
                ))}
              </Row>
            )}
          </Container>
        </section>

        {/* Доп блок */}
        <section className="py-5">
          <Container className="text-center">
            <h2>Не нашли нужную позицию?</h2>
            <p className="lead text-muted mb-4">
              Свяжитесь с нами — подберём аналог или привезём под заказ.
            </p>
            <Button as={Link as any} to="/contacts" variant="outline-primary" size="lg">
              Связаться с нами
            </Button>
          </Container>
        </section>
      </main>
      
      <Footer /> {/* Подвал */}
    </div>
  );
};

export default HomePage;