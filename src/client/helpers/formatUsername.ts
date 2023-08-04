export default (username: string) => {
  if (!username) return ''
  return username.toUpperCase()
}
