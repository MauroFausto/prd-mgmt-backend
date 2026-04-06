import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { LoginUseCase } from "../../application/use-cases/login.use-case";

@Controller("api/auth")
export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCase) {}

  @Post("login")
  @HttpCode(200)
  login(@Body() body: { email: string; password: string }) {
    return this.loginUseCase.execute(body);
  }
}
