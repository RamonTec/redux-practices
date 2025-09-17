export interface IUser {
  name: string;
  email: string;
  id: string;
  avatar: string;
}

export type UserListType = IUser[]
export type UserTypeCreateUserDto = Omit<IUser, 'id'>