import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { query } from '../db.js'
import { v4 as uuidv4 } from 'uuid'

const router = Router()

function requireAuth(req, res) {
  const auth = req.headers.authorization || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
  if (!token) return null
  try {
    return jwt.verify(token, process.env.JWT_SECRET)
  } catch {
    return null
  }
}

router.post('/', async (req, res) => {
  const user = requireAuth(req, res)
  if (!user) return res.status(401).json({ message: 'Unauthorized' })

  try {
    const { tipPercent = 0, taxPercent = 0, participants = [], items = [] } = req.body
    const sessionID = uuidv4()

    await query('INSERT INTO BillSession (sessionID, dateCreates) VALUES (?, CURDATE())', [sessionID])

    const participantMap = new Map()
    for (const p of participants) {
      const pid = uuidv4()
      await query('INSERT INTO Participant (participantID, name) VALUES (?, ?)', [pid, p.name])
      await query('INSERT INTO BillSession_Participant (sessionID, participantID) VALUES (?, ?)', [sessionID, pid])
      participantMap.set(p.tempId || p.name, pid)
    }

    let subtotal = 0
    for (const item of items) {
      const iid = uuidv4()
      await query('INSERT INTO Item (ItemID, name, price) VALUES (?, ?, ?)', [iid, item.name, item.price])
      subtotal += Number(item.price) || 0
      const shares = item.participants?.length ? item.participants : []
      for (const sp of shares) {
        const pid = participantMap.get(sp.tempId || sp.name)
        if (pid) {
          await query('INSERT INTO Item_Participant (ItemID, participantID) VALUES (?, ?)', [iid, pid])
        }
      }
    }

    const tipAmount = (Number(tipPercent) || 0) / 100 * subtotal
    const taxAmount = (Number(taxPercent) || 0) / 100 * subtotal
    const total = subtotal + tipAmount + taxAmount

    await query('INSERT INTO Summary (sessionID, subtotal, taxAmount, tipAmount, total) VALUES (?, ?, ?, ?, ?)', [sessionID, subtotal, taxAmount, tipAmount, total])

    res.json({ sessionID, summary: { subtotal, taxAmount, tipAmount, total } })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Failed to create session' })
  }
})

router.get('/:sessionID', async (req, res) => {
  try {
    const { sessionID } = req.params
    const summaryRows = await query('SELECT * FROM Summary WHERE sessionID = ?', [sessionID])
    const participants = await query('SELECT p.* FROM Participant p JOIN BillSession_Participant bp ON p.participantID = bp.participantID WHERE bp.sessionID = ?', [sessionID])
    const items = await query('SELECT * FROM Item WHERE ItemID IN (SELECT ItemID FROM Item_Participant WHERE participantID IN (SELECT participantID FROM BillSession_Participant WHERE sessionID = ?))', [sessionID])
    res.json({ summary: summaryRows[0] || null, participants, items })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Failed to fetch session' })
  }
})

export default router