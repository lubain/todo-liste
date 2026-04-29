import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const user = await this.usersService.create(
      dto.email,
      dto.name,
      dto.password,
    );
    const token = this.signToken(user.id, user.email, user.name);
    return {
      accessToken: token,
      user: { id: user.id, email: user.email, name: user.name },
    };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user)
      throw new UnauthorizedException('Email ou mot de passe incorrect');

    const valid = await this.usersService.validatePassword(
      dto.password,
      user.password,
    );
    if (!valid)
      throw new UnauthorizedException('Email ou mot de passe incorrect');

    const token = this.signToken(user.id, user.email, user.name);
    return {
      accessToken: token,
      user: { id: user.id, email: user.email, name: user.name },
    };
  }

  private signToken(sub: string, email: string, name: string): string {
    const payload: JwtPayload = { sub, email, name };
    return this.jwtService.sign(payload);
  }
}
