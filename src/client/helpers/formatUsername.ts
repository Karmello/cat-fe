export default (username: string) => {
  if (!username) return ''
  return username.charAt(0).toUpperCase() + username.slice(1).toLowerCase()
}
