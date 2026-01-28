import { Request, Response } from 'express'
import { OratoryAnalyzerService } from '../services/oratory-analyzer.service'
import { AnalysisRepository } from '../repositories/analysis.repository'
import { analyzeSchema } from '../schemas/analyze.schema'

export class AnalysisController {
    constructor (
        private analyzerService: OratoryAnalyzerService,
        private analysisRepository: AnalysisRepository,
    ) {}

    store = async (req: Request, res: Response) => {
        const validated = analyzeSchema.parse(req.body)

        const script = validated.script
        const markdown = await this.analyzerService.analyze(script)

        const analysis = await this.analysisRepository.create({
            script,
            markdown,
        })

        return res.status(201).json({
            id: analysis.id,
            markdown: analysis.markdown,
        })
    }
}