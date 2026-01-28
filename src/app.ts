import express from 'express'
import cors from 'cors'
import { router } from './api/routes'
import { errorHandler } from './middleware/error-handler'

export function createApp() {
    const app = express();

    app.use(cors({
        origin: '*',
        credentials: true,
    }))

    app.use(express.json())

    app.use('/api', router)
    
    app.use(errorHandler)

    return app
}