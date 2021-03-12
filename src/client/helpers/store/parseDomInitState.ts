export default () => {
  const initialStateElement = document.getElementById('initialState')

  if (initialStateElement) {
    return JSON.parse(decodeURIComponent(initialStateElement.innerHTML))
  }
}
