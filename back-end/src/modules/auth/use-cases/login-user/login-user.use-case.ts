import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { InvalidCredentials, UserNotFound } from '../../../../helpers/api-errors';
import { UserRepositoryInterface } from '../../repositories/user.repository.interface';

interface IUserResponse {
  token: string;
  id: string;
  name: string;
}

class LoginUserUseCase {
  constructor(private authRepository: UserRepositoryInterface) {}

  async execute(email: string, password: string): Promise<IUserResponse | null> {
    const userExists = await this.authRepository.getUserByEmail(email);
    if (!userExists) throw new UserNotFound();

    const isPasswordCorrect = await bcrypt.compare(password, userExists.senhaHash);
    if (!isPasswordCorrect) throw new InvalidCredentials();

    const { id, nome } = userExists;

    const token = jwt.sign({ id, name: nome, email }, process.env.JWT_SECRET as string, {
      expiresIn: '1h',
    });

    return {
      token,
      id: userExists.id,
      name: userExists.nome,
    };
  }
}

export { LoginUserUseCase };
