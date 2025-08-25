import { User, Role } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(user: User): Promise<void>;
}

export interface RoleRepository {
  findById(id: number): Promise<Role | null>;
  findAll(): Promise<Role[]>;
  create(role: Role): Promise<void>;
}