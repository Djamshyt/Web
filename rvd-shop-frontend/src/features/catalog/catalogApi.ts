import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Category, Product } from '../../shared/types';
import type { RootState } from '../../app/store';

export const catalogApi = createApi({
  reducerPath: 'catalogApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'http://localhost:5000/api',
    // Автоматически прикрепляем JWT токен к каждому запросу, если он есть
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    }
  }),
  endpoints: (builder) => ({
    // 1. Категории
    getCategories: builder.query<Category[], void>({
      query: () => 'categories',
    }),
    
    // 2. Все товары (с фильтром)
    getProducts: builder.query<Product[], { categoryId?: number }>({
      query: (args) => ({
        url: 'products',
        params: { categoryId: args.categoryId },
      }),
    }),

    // 3. Один товар
    getProductById: builder.query<Product, number>({
      query: (id) => `products/${id}`,
    }),

    // 4. Вход
    login: builder.mutation<{ token: string }, any>({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),

    // 5. Регистрация
    register: builder.mutation<{ message: string }, any>({
      query: (credentials) => ({
        url: 'auth/register',
        method: 'POST',
        body: credentials,
      }),
    }),

    // 6. Получение профиля
    getMe: builder.query<{ id: number; email: string; role: string }, void>({
      query: () => 'auth/me',
    }),

    // 7. Создание заказа
    createOrder: builder.mutation<any, any>({
      query: (orderData) => ({
        url: 'orders',
        method: 'POST',
        body: orderData,
      }),
    }),

    // 8. Получение истории заказов
    getMyOrders: builder.query<any[], void>({
      query: () => 'orders/my',
    }),
  }),
});

// ЭКСПОРТ ХУКОВ
export const { 
  useGetCategoriesQuery, 
  useGetProductsQuery, 
  useGetProductByIdQuery,
  useLoginMutation,
  useRegisterMutation,
  useGetMeQuery,
  useCreateOrderMutation,
  useGetMyOrdersQuery
} = catalogApi;