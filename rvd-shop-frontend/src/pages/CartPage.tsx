import { Container, Table, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../shared/types/hooks';
import { removeFromCart, updateQuantity } from '../features/cart/cartSlice';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const navigate = useNavigate();
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1 bg-light py-5">
        <Container>
          <h2 className="mb-4">Ваша корзина</h2>

          {cartItems.length === 0 ? (
            <Card className="text-center p-5 shadow-sm border-0">
              <h4 className="text-muted mb-4">Ваша корзина пока пуста</h4>
              <Link to="/catalog" className="btn btn-primary">Перейти в каталог</Link>
            </Card>
          ) : (
            <div className="row">
              <div className="col-lg-8 mb-4">
                <Card className="shadow-sm border-0">
                  <Table responsive className="mb-0 align-middle">
                    <thead>
                      <tr>
                        <th>Товар</th>
                        <th>Цена</th>
                        <th>Кол-во</th>
                        <th>Сумма</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <img src={item.imageUrl || 'https://placehold.co/50x50'} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} className="me-3 rounded" />
                              <span className="fw-bold">{item.name}</span>
                            </div>
                          </td>
                          <td>{item.price.toLocaleString('ru-RU')} ₽</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Button variant="outline-secondary" size="sm" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>-</Button>
                              <span className="mx-2">{item.quantity}</span>
                              <Button variant="outline-secondary" size="sm" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</Button>
                            </div>
                          </td>
                          <td className="fw-bold text-primary">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</td>
                          <td>
                            <Button variant="outline-danger" size="sm" onClick={() => dispatch(removeFromCart(item.id))}>Удалить</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Card>
              </div>

              <div className="col-lg-4">
                <Card className="shadow-sm border-0">
                  <Card.Body>
                    <h4 className="mb-4">Итого</h4>
                    <div className="d-flex justify-content-between mb-4">
                      <span className="text-muted">Сумма заказа:</span>
                      <h4 className="text-primary fw-bold">{totalPrice.toLocaleString('ru-RU')} ₽</h4>
                    </div>
                    <Button variant="primary" size="lg" className="w-100" onClick={() => navigate('/checkout')}>Оформить заказ</Button>
                  </Card.Body>
                </Card>
              </div>
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </div>
  );
};

export default CartPage;