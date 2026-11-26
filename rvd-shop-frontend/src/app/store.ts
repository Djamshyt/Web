import { configureStore } from '@reduxjs/toolkit';
import { catalogApi } from '../features/catalog/catalogApi';
import cartReducer from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';

//глобальное хранилище данных (Store)
export const store = configureStore({
  //редьюсеры
  reducer: {
    [catalogApi.reducerPath]: catalogApi.reducer, // Состояние для API (кэш, загрузка)
    cart: cartReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(catalogApi.middleware),
});

// Типы для TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;