import { prisma } from '@/config/prisma';
import { Term } from '@/domain/entities/Term';
import { TermType } from '@/domain/enums/TermType';
import { ITermRepository } from '@/domain/repositories/ITermRepository';
import { $Enums } from '@prisma/client';

type PrismaTerm = {
    id: string;
    type: $Enums.TermType;
    content: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
};

export class TermPrismaRepository implements ITermRepository {
  async upsert(data: Term): Promise<Term> {
    const term = await prisma.term.upsert({
      where: {
        type: data.type
      },
      update: {
        content: data.content,
        version: data.version + 1,
        updatedAt: new Date()
      },
      create: {
        content: data.content,
        version: data.version,
        type: data.type
      }
    });

    return this.mapToEntity(term);
  }

  async findByType(type: TermType): Promise<Term | null> {
    const term = await prisma.term.findUnique({ where: { type } });

    if (!term) {
      return null;
    }

    return this.mapToEntity(term);
  }

  async delete(id: string): Promise<void> {
    await prisma.term.delete({ where: { id } });
  }

  private mapToEntity(type: PrismaTerm): Term {

    return new Term({
      id: type.id,
      content: type.content,
      version: type.version,
      type: TermType[type.type],
    });
  }
}
