import { configureStore, type Middleware } from '@reduxjs/toolkit';
import usersReducer from '../store/users/slice';

const persistanceLocalStorageMiddleware: Middleware = (store) => (next) => (action) => {
  next(action);
  try {
    const serializedState = JSON.stringify(store.getState());
    localStorage.setItem('state', serializedState);
  } catch (e) {
    console.log(e);
  }
};

export const store = configureStore({
  reducer: {
    users: usersReducer
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(persistanceLocalStorageMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;