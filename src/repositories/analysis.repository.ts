import { prisma } from '../db/prisma';

export class AnalysisRepository {
    async create(data: { script: string; markdown: string }) {
        return prisma.analysis.create({
            data,
        });
    }
}