import { State } from 'client/utils'

export default (): State | null => {
  const initialStateElement = document.getElementById('initialState')

  if (!initialStateElement) return null

  return JSON.parse(decodeURIComponent(initialStateElement.innerHTML))
}
