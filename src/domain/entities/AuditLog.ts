export class AuditLog {
  constructor(
    readonly id: string,
    readonly action: string,
    readonly timestamp: Date,
    readonly userId: string
  ) {}
}
