export default function ItemList({ items, remove }) {
  return (
    <ul className="space-y-2">
      {items.map(it => (
        <li key={it.tempId} className="flex items-center justify-between">
          <span>{it.name} — Rp {Number(it.price).toLocaleString('id-ID')}</span>
          <button className="text-sm text-red-600" onClick={()=>remove(it.tempId)}>Hapus</button>
        </li>
      ))}
    </ul>
  )
}