import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import type { Category } from '../../shared/types';

interface Props {
  category: Category;
}

const CategoryCard = ({ category }: Props) => (
  <Card className="h-100 shadow-sm">
    {/* Картинка */}
    <Card.Img 
      variant="top" 
      src={category.imageUrl || 'https://placehold.co/600x400?text=Нет+фото'} 
      style={{ height: '200px', objectFit: 'cover' }} // objectFit: cover не дает картинке сплющиться
    />
    <Card.Body className="d-flex flex-column">
      <Card.Title>{category.name}</Card.Title>
      <Card.Text className="text-muted flex-grow-1">
        {category.description ?? 'Описание скоро появится'}
      </Card.Text>
      <Button as={Link as any} to={`/catalog`} variant="primary">
        Перейти в каталог
      </Button>
    </Card.Body>
  </Card>
);

export default CategoryCard;