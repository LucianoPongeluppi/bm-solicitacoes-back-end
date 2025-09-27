export interface ForgotPasswordDTO {
  email: string;
}

export interface ResetPasswordDTO {
  code: string;
  email: string;
  newPassword: string;
}
