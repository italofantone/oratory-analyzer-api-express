import { Router } from 'express'
import { AnalysisController } from '../controllers/analysis.controller'
import { OratoryAnalyzerService } from '../services/oratory-analyzer.service'
import { AnalysisRepository } from '../repositories/analysis.repository'

export const router = Router()

const analyzerService = new OratoryAnalyzerService()
const analysisRepository = new AnalysisRepository()
const controller = new AnalysisController(analyzerService, analysisRepository)

router.post('/analyze', controller.store)