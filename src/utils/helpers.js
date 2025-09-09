export const uid = (prefix='t') => prefix + Math.random().toString(36).slice(2,9)

export const formatDate = (iso) => {
  if(!iso) return ''
  try {
    const d = new Date(iso)
    return d.toLocaleDateString()
  } catch { return iso }
}
