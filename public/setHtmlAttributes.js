const html = document.querySelector('html')

const localConfig = JSON.parse(window.localStorage['ask-the-world-app'] || null)

if (
  localConfig?.authUser &&
  localConfig.users &&
  localConfig.users[localConfig.authUser.id]
) {
  const userConfig = localConfig.users[localConfig.authUser.id]
  html.setAttribute('lang', userConfig.lang)
  html.setAttribute('data-theme', userConfig.theme)
} else {
  html.setAttribute('lang', 'EN')
  html.setAttribute('data-theme', 'light')
}
