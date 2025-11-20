import { Router } from 'express'
import { query } from '../db.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'

const router = Router()

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' })

    const existing = await query('SELECT * FROM User WHERE email = ?', [email])
    if (existing.length) return res.status(409).json({ message: 'Email already registered' })

    const hash = await bcrypt.hash(password, 10)
    const userID = uuidv4()
    await query('INSERT INTO User (UserID, name, email, password) VALUES (?, ?, ?, ?)', [userID, name, email, hash])

    const token = jwt.sign({ userID, email }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, user: { userID, name, email } })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const users = await query('SELECT * FROM User WHERE email = ?', [email])
    if (!users.length) return res.status(401).json({ message: 'Invalid credentials' })
    const user = users[0]
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' })
    const token = jwt.sign({ userID: user.UserID, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, user: { userID: user.UserID, name: user.name, email: user.email } })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Server error' })
  }
})

export default router