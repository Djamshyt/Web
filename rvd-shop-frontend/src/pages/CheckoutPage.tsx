import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../shared/types/hooks';
import { useCreateOrderMutation } from '../features/catalog/catalogApi';
import { clearCart } from '../features/cart/cartSlice';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const CheckoutPage = () => {
  const cartItems = useAppSelector((state) => state.cart.items);
  const isAuth = useAppSelector((state) => state.auth.isAuthenticated);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const [createOrder, { isLoading }] = useCreateOrderMutation();

  // Считаем итоговую сумму
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Если корзина пуста или нет авторизации — выкидываем
  useEffect(() => {
    if (!isAuth) navigate('/login');
    if (cartItems.length === 0) navigate('/cart');
  }, [isAuth, cartItems, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Формируем данные для бэкенда
    const orderData = {
      address,
      phone,
      items: cartItems.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {
      await createOrder(orderData).unwrap();
      dispatch(clearCart()); // Очищаем корзину в Redux
      alert('Заказ успешно оформлен! Наш менеджер свяжется с вами.');
      navigate('/profile'); // Кидаем в личный кабинет
    } catch (err: any) {
      setError('Ошибка при оформлении заказа. Попробуйте еще раз.');
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      <main className="flex-grow-1 py-5">
        <Container>
          <h2 className="mb-4">Оформление заказа</h2>
          <Row className="g-4">
            
            {/* Форма доставки */}
            <Col lg={7}>
              <Card className="shadow-sm border-0">
                <Card.Body className="p-4">
                  <h4 className="mb-4">Данные для доставки</h4>
                  {error && <Alert variant="danger">{error}</Alert>}
                  
                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Адрес доставки</Form.Label>
                      <Form.Control 
                        type="text" 
                        placeholder="Город, улица, дом, квартира" 
                        value={address} 
                        onChange={(e) => setAddress(e.target.value)} 
                        required 
                      />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label>Контактный телефон</Form.Label>
                      <Form.Control 
                        type="tel" 
                        placeholder="+7 (___) ___-__-__" 
                        value={phone} 
                        onChange={(e) => setPhone(e.target.value)} 
                        required 
                      />
                    </Form.Group>

                    <Button variant="primary" type="submit" size="lg" className="w-100" disabled={isLoading}>
                      {isLoading ? 'Оформление...' : `Подтвердить заказ на ${totalPrice.toLocaleString('ru-RU')} ₽`}
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>

            {/* Краткая сводка заказа */}
            <Col lg={5}>
              <Card className="shadow-sm border-0">
                <Card.Body className="p-4">
                  <h4 className="mb-4">Ваш заказ</h4>
                  {cartItems.map(item => (
                    <div key={item.id} className="d-flex justify-content-between mb-2 small">
                      <span>{item.name} <strong className="text-muted">x{item.quantity}</strong></span>
                      <span className="fw-bold">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
                    </div>
                  ))}
                  <hr />
                  <div className="d-flex justify-content-between">
                    <h5>Итого:</h5>
                    <h5 className="text-primary">{totalPrice.toLocaleString('ru-RU')} ₽</h5>
                  </div>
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

export default CheckoutPage;