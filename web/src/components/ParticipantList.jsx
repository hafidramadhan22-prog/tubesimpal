export default function ParticipantList({ participants, remove }) {
  return (
    <ul className="space-y-2">
      {participants.map(p => (
        <li key={p.tempId} className="flex items-center justify-between">
          <span>{p.name}</span>
          <button className="text-sm text-red-600" onClick={()=>remove(p.tempId)}>Hapus</button>
        </li>
      ))}
    </ul>
  )
}