import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { query } from '../db.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const auth = req.headers.authorization || ''
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
    if (!token) return res.status(401).json({ message: 'No token' })
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const users = await query('SELECT UserID, name, email FROM User WHERE UserID = ?', [payload.userID])
    if (!users.length) return res.status(404).json({ message: 'User not found' })
    res.json(users[0])
  } catch (e) {
    console.error(e)
    res.status(401).json({ message: 'Invalid token' })
  }
})

export default router