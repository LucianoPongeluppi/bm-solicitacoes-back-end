export interface EmailService {
  sendPasswordResetCode(to: string, resetCode: string, recipientName?: string): Promise<void>;
}
