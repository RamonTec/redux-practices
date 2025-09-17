import { useSelector } from "react-redux";
import { deleteUserById, addUser, updateUser } from "../store/users/slice";
import type { IUser, UserTypeCreateUserDto } from "../types/user";
import { useAppDispatch } from "./useStore";
import type { RootState } from "../store";


export const useUserAction = () => {
  const dispatch = useAppDispatch();

  const users = useSelector((state: RootState) => state.users);

  const handleRemoveUser = (id: string) => {
    dispatch(deleteUserById(id));
  };

  const handleAddUser = (user: UserTypeCreateUserDto) => {
    dispatch(addUser(user));
  };

  const handleUpdateUser = (user: IUser) => {
    dispatch(updateUser(user));
  };

  return {
    users,
    handleRemoveUser,
    handleAddUser,
    handleUpdateUser,
  };
}