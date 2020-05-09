import { getPageByPath, getPageByKey } from 'client/helpers'
import { PageKey, TPage } from 'utils/index'

let initialLoad = true

export const determinePage = (
  authToken: string,
  pathname: string,
  push: (pathname: string) => void
): TPage => {
  //
  let page = getPageByPath(pathname)

  if (!authToken) {
    if (!page || page.key === PageKey.RootPage || (initialLoad && page.key !== PageKey.AuthPage)) {
      page = getPageByKey(PageKey.AuthPage)
      push(page.path)
    }
  } else {
    if (!page || (initialLoad && page.disableInitialLoadEnter)) {
      page = getPageByKey(PageKey.RootPage)
      push(page.path)
    }
  }

  initialLoad = false
  return page
}

export const removeJssStyles = () => {
  const jssStyles = document.querySelector('#jss-server-side')
  if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
}
