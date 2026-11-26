import { useState } from 'react'; //
import { Container, Row, Col, Card, Button, Spinner, InputGroup, Form } from 'react-bootstrap';
import { useSearchParams, Link } from 'react-router-dom';
import { useGetProductsQuery } from '../features/catalog/catalogApi';
import { useAppDispatch } from '../shared/types/hooks';
import { addToCart } from '../features/cart/cartSlice';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import type { Product } from '../shared/types';

const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get('categoryId') ? Number(searchParams.get('categoryId')) : undefined;
  
  const dispatch = useAppDispatch();
  const { data: products, isLoading, isError } = useGetProductsQuery({ categoryId });

  // количество 
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  // Изменение количества 
  const handleQuantityChange = (productId: number, delta: number) => {
    setQuantities((prev) => {
      const currentQty = prev[productId] || 1;
      const newQty = Math.max(1, currentQty + delta);
      return { ...prev, [productId]: newQty };
    });
  };

  // Добавление в корзину 
  const handleAddToCart = (product: Product) => {
    const qty = quantities[product.id] || 1;
    dispatch(addToCart({ product, quantity: qty }));
    alert(`"${product.name}" (${qty} шт.) в корзине!`);
    
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      
      <main className="flex-grow-1 bg-light py-4">
        <Container>
          <h2 className="mb-4">Каталог товаров</h2>
          
          {isLoading && <div className="text-center mt-5"><Spinner animation="border" /></div>}
          {isError && <p className="text-danger">Ошибка загрузки товаров. Проверьте бэкенд.</p>}
          
          {!isLoading && !isError && (
            <Row xs={1} md={2} lg={3} xl={4} className="g-4">
              {products?.map((product) => {
                const qty = quantities[product.id] || 1;

                return (
                  <Col key={product.id}>
                    <Card className="h-100 shadow-sm border-0">
                      
                      <Link to={`/product/${product.id}`}>
                        <Card.Img 
                          variant="top" 
                          src={product.imageUrl || 'https://placehold.co/400x300?text=Нет+фото'} 
                          style={{ height: '220px', objectFit: 'cover' }}
                        />
                      </Link>
                      
                      <Card.Body className="d-flex flex-column">
                        <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
                          <Card.Title className="fs-6 fw-bold mb-2">{product.name}</Card.Title>
                        </Link>
                        
                        <Card.Subtitle className="mb-3 text-muted small">
                          Арт: {product.sku}
                        </Card.Subtitle>
                        
                        <h5 className="text-primary mt-auto mb-3 fw-bold">
                          {product.price.toLocaleString('ru-RU')} ₽
                        </h5>
                        
                        {/* СЧЕТЧИК КОЛИЧЕСТВА */}
                        <InputGroup className="mb-2">
                          <Button 
                            variant="outline-secondary" 
                            onClick={() => handleQuantityChange(product.id, -1)}
                          >
                            -
                          </Button>
                          <Form.Control 
                            className="text-center" 
                            value={qty} 
                            readOnly 
                          />
                          <Button 
                            variant="outline-secondary" 
                            onClick={() => handleQuantityChange(product.id, 1)}
                          >
                            +
                          </Button>
                        </InputGroup>

                        <Button 
                          variant="primary" 
                          onClick={() => handleAddToCart(product)}
                        >
                          В корзину
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          )}
          
          {products?.length === 0 && (
            <div className="text-center mt-5">
              <h4 className="text-muted">В этой категории пока нет товаров.</h4>
            </div>
          )}
        </Container>
      </main>
      
      <Footer />
    </div>
  );
};

export default CatalogPage;