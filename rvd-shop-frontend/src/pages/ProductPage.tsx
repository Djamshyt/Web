import { useState } from 'react'; // <-- Добавили useState
import { Container, Row, Col, Button, Spinner, Badge, InputGroup, Form } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetProductByIdQuery } from '../features/catalog/catalogApi';
import { useAppDispatch } from '../shared/types/hooks'; 
import { addToCart } from '../features/cart/cartSlice';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();


  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading, isError } = useGetProductByIdQuery(Number(id));

  if (isLoading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;
  if (isError || !product) return <div className="text-center mt-5 text-danger">Товар не найден</div>;

  const handleAddToCart = () => {

    dispatch(addToCart({ product, quantity }));
    alert(`Товар "${product.name}" (${quantity} шт.) добавлен в корзину!`);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1 bg-light py-5">
        <Container>
          <Button variant="outline-secondary" className="mb-4" onClick={() => navigate(-1)}>
            &larr; Назад в каталог
          </Button>
          
          <Row className="bg-white p-4 p-md-5 rounded shadow-sm">
            <Col lg={6} className="mb-4 mb-lg-0 text-center">
              <img 
                src={product.imageUrl || 'https://placehold.co/600x400?text=Нет+фото'} 
                alt={product.name} 
                className="img-fluid rounded border"
                style={{ width: '100%', maxHeight: '500px', objectFit: 'contain' }}
              />
            </Col>
            
            <Col lg={6} className="d-flex flex-column">
              <div className="mb-2">
                <Badge bg="secondary">{product.category?.name || 'Без категории'}</Badge>
              </div>
              
              <h2 className="mb-3">{product.name}</h2>
              <p className="text-muted mb-4">Артикул: <strong>{product.sku}</strong></p>
              
              <h3 className="text-primary mb-4 fw-bold">{product.price.toLocaleString('ru-RU')} ₽</h3>
              
              <div className="mb-4 flex-grow-1">
                <h5>Описание</h5>
                <p className="text-muted">{product.description || 'Описание для этого товара пока не добавлено.'}</p>
              </div>
              

              <Row className="align-items-center">
                <Col xs="auto" className="mb-3 mb-sm-0">
                  <InputGroup style={{ width: '130px' }}>
                    <Button 
                      variant="outline-secondary" 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </Button>
                    <Form.Control 
                      className="text-center" 
                      value={quantity} 
                      readOnly 
                    />
                    <Button 
                      variant="outline-secondary" 
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </Button>
                  </InputGroup>
                </Col>
                <Col>
                  <Button variant="primary" size="lg" className="w-100" onClick={handleAddToCart}>
                    Добавить в корзину
                  </Button>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </main>
      <Footer />
    </div>
  );
};

export default ProductPage;