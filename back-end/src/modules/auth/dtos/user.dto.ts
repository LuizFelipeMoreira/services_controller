export type UserProfile = 'admin' | 'usuario';

/** Fields accepted when a user is created. */
export interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
  perfil?: UserProfile;
  ativo?: boolean;
  unidadeId?: string | null;
}

/** User persisted by Sequelize, including its generated fields. */
export interface UserResponseDTO {
  id: string;
  name: string;
  email: string;
  password: string;
  perfil: UserProfile;
  ativo: boolean;
  unidadeId: string | null;
  createdAt: string;
  updatedAt: string;
}

/** @deprecated Use CreateUserDTO for input data. */
export type IUser = CreateUserDTO;
