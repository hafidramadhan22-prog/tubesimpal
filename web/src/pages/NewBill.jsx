import { useMemo, useState } from 'react'
import api from '../api/client'
import ParticipantList from '../components/ParticipantList'
import ItemList from '../components/ItemList'
import SummaryCard from '../components/SummaryCard'

function Toggle({ value, onChange }) {
  return (
    <div className="inline-flex bg-gray-100 rounded-lg overflow-hidden">
      <button className={`px-4 py-2 ${value==='participants'?'bg-white':''}`} onClick={()=>onChange('participants')}>Participants</button>
      <button className={`px-4 py-2 ${value==='items'?'bg-white':''}`} onClick={()=>onChange('items')}>Items</button>
    </div>
  )
}

export default function NewBill() {
  const [mode, setMode] = useState('participants')
  const [name, setName] = useState('')
  const [itemName, setItemName] = useState('')
  const [price, setPrice] = useState('')
  const [participants, setParticipants] = useState([])
  const [items, setItems] = useState([])
  const [tipPercent, setTipPercent] = useState(15)
  const [taxPercent, setTaxPercent] = useState(0)
  const [msg, setMsg] = useState('')

  function addParticipant() {
    if (!name.trim()) return
    setParticipants(p => [...p, { tempId: crypto.randomUUID(), name }])
    setName('')
  }

  function removeParticipant(id) {
    setParticipants(p => p.filter(x => x.tempId !== id))
    setItems(it => it.map(i => ({...i, participants: (i.participants||[]).filter(pp => pp.tempId !== id)})))
  }

  function addItem() {
    if (!itemName.trim() || !price) return
    setItems(it => [...it, { tempId: crypto.randomUUID(), name: itemName, price: Number(price), participants: [] }])
    setItemName('')
    setPrice('')
  }

  function removeItem(id) { setItems(it => it.filter(i => i.tempId !== id)) }

  const subtotal = useMemo(() => items.reduce((a,b)=>a + (Number(b.price)||0), 0), [items])

  function toggleShare(itemId, participantId) {
    setItems(items => items.map(it => {
      if (it.tempId !== itemId) return it
      const has = it.participants?.some(p => p.tempId === participantId)
      return {
        ...it,
        participants: has ? it.participants.filter(p=>p.tempId!==participantId) : [...(it.participants||[]), participants.find(p=>p.tempId===participantId)]
      }
    }))
  }

  async function saveSession() {
    try {
      const payload = { tipPercent, taxPercent, participants, items }
      const { data } = await api.post('/sessions', payload)
      setMsg(`Struk disimpan. ID: ${data.sessionID}`)
    } catch (e) {
      setMsg(e.response?.data?.message || 'Gagal menyimpan struk')
    }
  }

  function resetAll() {
    setParticipants([]); setItems([]); setTipPercent(15); setTaxPercent(0); setMsg('')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-1">Buat Struk Baru</h2>
      <p className="text-center text-gray-600 mb-6">Patungan jadi mudah</p>
      {msg && <div className="mb-4 text-sm text-green-700">{msg}</div>}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Setup</h3>
              <Toggle value={mode} onChange={setMode} />
            </div>
            {mode==='participants' ? (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input className="input flex-1" placeholder="Enter name" value={name} onChange={e=>setName(e.target.value)} />
                  <button className="btn btn-success" onClick={addParticipant}>Add</button>
                </div>
                <ParticipantList participants={participants} remove={removeParticipant} />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input className="input flex-1" placeholder="Nama Item" value={itemName} onChange={e=>setItemName(e.target.value)} />
                  <input className="input w-40" type="number" placeholder="Harga" value={price} onChange={e=>setPrice(e.target.value)} />
                  <button className="btn btn-success" onClick={addItem}>Add</button>
                </div>
                <ItemList items={items} remove={removeItem} />
              </div>
            )}
          </div>

          <div className="card p-4">
            <h3 className="font-semibold mb-3">Split Items</h3>
            {items.length === 0 ? (
              <p className="text-sm text-gray-600">No items added yet. Add your first item to get started!</p>
            ) : (
              <div className="space-y-4">
                {items.map(item => (
                  <div key={item.tempId} className="border rounded-lg p-3">
                    <div className="font-medium mb-2">{item.name} — Rp {Number(item.price).toLocaleString('id-ID')}</div>
                    <div className="flex flex-wrap gap-3">
                      {participants.map(p => (
                        <label key={p.tempId} className="inline-flex items-center gap-2 text-sm">
                          <input type="checkbox" checked={!!item.participants?.some(x=>x.tempId===p.tempId)} onChange={()=>toggleShare(item.tempId, p.tempId)} />
                          <span>{p.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-4">
            <h3 className="font-semibold mb-3">Adjustments</h3>
            <div className="space-y-3">
              <div>
                <label className="label">Tip (%)</label>
                <input className="input" type="number" value={tipPercent} onChange={e=>setTipPercent(e.target.value)} />
              </div>
              <div>
                <label className="label">Tax (%)</label>
                <input className="input" type="number" value={taxPercent} onChange={e=>setTaxPercent(e.target.value)} />
              </div>
            </div>
          </div>
          <SummaryCard subtotal={subtotal} tipPercent={tipPercent} taxPercent={taxPercent} />
          <button className="btn btn-success w-full" onClick={saveSession}>Share Struk</button>
          <button className="btn w-full" onClick={resetAll}>Reset All</button>
        </div>
      </div>
    </div>
  )
}