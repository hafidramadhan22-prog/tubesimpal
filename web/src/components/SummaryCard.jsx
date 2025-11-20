export default function SummaryCard({ subtotal, tipPercent, taxPercent }) {
  const tipAmount = (Number(tipPercent)||0)/100*subtotal
  const taxAmount = (Number(taxPercent)||0)/100*subtotal
  const total = subtotal + tipAmount + taxAmount
  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-3">Summary</h3>
      <div className="flex justify-between text-sm"><span>Subtotal:</span><span>Rp {subtotal.toLocaleString('id-ID')}</span></div>
      <div className="flex justify-between text-sm"><span>Tip ({tipPercent}%):</span><span>Rp {tipAmount.toLocaleString('id-ID')}</span></div>
      <div className="flex justify-between text-sm"><span>Tax ({taxPercent}%):</span><span>Rp {taxAmount.toLocaleString('id-ID')}</span></div>
      <div className="border-t mt-3 pt-3 flex justify-between font-semibold"><span>Total:</span><span>Rp {total.toLocaleString('id-ID')}</span></div>
    </div>
  )
}