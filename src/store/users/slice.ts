import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IUser, UserTypeCreateUserDto } from '../../types/user';

const initialState: IUser[]  = (() => {
  const storedState = localStorage.getItem('state');
  if (storedState) {
    try {
      return JSON.parse(storedState).users;
    } catch (e) {
      console.log(e);
    }
  }
  return [];
})();

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    deleteUserById: (state, action: PayloadAction<string>) => {
      return state.filter(user => user.id !== action.payload);
    },
    addUser: (state, action: PayloadAction<UserTypeCreateUserDto>) => {
      const id = crypto.randomUUID();
      return [...state, { ...action.payload, id }];
    },
    updateUser: (state, action: PayloadAction<IUser>) => {
      const index = state.findIndex(user => user.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    rollBackUser: (state, action: PayloadAction<IUser>) => {
      const isUserExist = state.some(user => user.id === action.payload.id);
      if (!isUserExist) {
        return [...state, action.payload]
      }
    }
  }
});

export default usersSlice.reducer;
export const { deleteUserById, addUser, updateUser } = usersSlice.actions;