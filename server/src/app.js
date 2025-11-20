import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import authRouter from './routes/auth.js'
import sessionRouter from './routes/sessions.js'
import meRouter from './routes/me.js'

dotenv.config()

const app = express()
app.use(cors({ origin: '*', credentials: true }))
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.use('/api/auth', authRouter)
app.use('/api/sessions', sessionRouter)
app.use('/api/me', meRouter)

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`pisang server running on http://localhost:${port}`)
})