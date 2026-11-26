import { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useLoginMutation, useRegisterMutation } from '../features/catalog/catalogApi';
import { useAppDispatch } from '../shared/types/hooks';
import { setCredentials } from '../features/auth/authSlice';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const LoginPage = () => {
  // Режим: true - регистрация, false - вход
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [login, { isLoading: isLoginLoading }] = useLoginMutation();
  const [register, { isLoading: isRegisterLoading }] = useRegisterMutation();
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    try {
      if (isRegister) {
        // Если регистрация
        await register({ email, password }).unwrap();
        setSuccessMsg('Регистрация успешна! Теперь можно войти.');
        setIsRegister(false); // Переключаем на форму входа
      } else {
        // Если вход
        const result = await login({ email, password }).unwrap();
        dispatch(setCredentials(result.token)); // Сохраняем токен в Redux
        navigate('/'); // Перекидываем на главную
      }
    } catch (err: any) {
      setError(err.data || 'Произошла ошибка. Проверьте данные.');
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      <Container className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <Card className="shadow-sm border-0" style={{ width: '400px' }}>
          <Card.Body className="p-4">
            <h3 className="text-center mb-4">{isRegister ? 'Регистрация' : 'Вход в аккаунт'}</h3>
            
            {error && <Alert variant="danger">{error}</Alert>}
            {successMsg && <Alert variant="success">{successMsg}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Пароль</Form.Label>
                <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100 mb-3" disabled={isLoginLoading || isRegisterLoading}>
                {isLoginLoading || isRegisterLoading ? 'Загрузка...' : (isRegister ? 'Зарегистрироваться' : 'Войти')}
              </Button>

              <div className="text-center">
                <Button variant="link" className="text-decoration-none" onClick={() => setIsRegister(!isRegister)}>
                  {isRegister ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться'}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>
      <Footer />
    </div>
  );
};

export default LoginPage;