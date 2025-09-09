export default function Modal({ open, title, children, onClose }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative max-w-md w-full bg-white rounded-2xl p-4 shadow-lg">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <div>{children}</div>
      </div>
    </div>
  )
}
