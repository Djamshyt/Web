import { Container, Card, Row, Col, Spinner, Badge, Button, Accordion } from 'react-bootstrap';
import { useGetMeQuery, useGetMyOrdersQuery } from '../features/catalog/catalogApi';
import { useAppSelector } from '../shared/types/hooks';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const ProfilePage = () => {
  const isAuth = useAppSelector((state) => state.auth.isAuthenticated);
  const navigate = useNavigate();
  
  // Запрашиваем профиль и историю заказов
  const { data: user, isLoading: isUserLoading } = useGetMeQuery(undefined, { skip: !isAuth });
  const { data: orders, isLoading: isOrdersLoading } = useGetMyOrdersQuery(undefined, { skip: !isAuth });

  useEffect(() => {
    if (!isAuth) navigate('/login');
  }, [isAuth, navigate]);

  if (isUserLoading || isOrdersLoading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      
      <main className="flex-grow-1 py-5">
        <Container>
          <h2 className="mb-4">Личный кабинет</h2>
          
          <Row className="g-4">
            {/* Карточка профиля */}
            <Col lg={4}>
              <Card className="shadow-sm border-0">
                <Card.Body className="text-center p-4">
                  <div 
                    className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{ width: '80px', height: '80px', fontSize: '32px' }}
                  >
                    {user?.email ? user.email[0].toUpperCase() : '?'}
                  </div>
                  <h4>{user?.email}</h4>
                  <Badge bg="secondary" className="mb-3">{user?.role}</Badge>
                  <p className="text-muted small">ID: {user?.id}</p>
                </Card.Body>
              </Card>
            </Col>

            {/* История заказов */}
            <Col lg={8}>
              <Card className="shadow-sm border-0 h-100">
                <Card.Body className="p-4">
                  <h4 className="mb-4">История заказов</h4>
                  
                  {!orders || orders.length === 0 ? (
                    <div className="text-center py-5">
                      <p className="text-muted mb-4">У вас пока нет оформленных заказов.</p>
                      <Button variant="primary" onClick={() => navigate('/catalog')}>Перейти в каталог</Button>
                    </div>
                  ) : (
                    <Accordion>
                      {orders.map((order: any, index: number) => (
                        <Accordion.Item eventKey={index.toString()} key={order.id}>
                          <Accordion.Header>
                            <div className="d-flex justify-content-between w-100 pe-3">
                              <span><strong>Заказ №{order.id}</strong> от {new Date(order.createdAt).toLocaleDateString('ru-RU')}</span>
                              <span className="text-primary fw-bold">{order.totalAmount.toLocaleString('ru-RU')} ₽</span>
                            </div>
                          </Accordion.Header>
                          <Accordion.Body>
                            <p className="mb-2 text-muted small"><strong>Адрес:</strong> {order.address}</p>
                            <hr />
                            <h6 className="mb-3">Состав заказа:</h6>
                            <ul className="list-unstyled">
                              {order.items.map((item: any, i: number) => (
                                <li key={i} className="d-flex justify-content-between mb-2 small">
                                  <span>{item.productName} <Badge bg="light" text="dark">x{item.quantity}</Badge></span>
                                  <span className="fw-bold">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
                                </li>
                              ))}
                            </ul>
                          </Accordion.Body>
                        </Accordion.Item>
                      ))}
                    </Accordion>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProfilePage;