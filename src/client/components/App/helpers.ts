import { getPageConfigByKey, getPageConfigByPath } from 'client/helpers'
import { PageKey, TPage } from 'utils/index'

let initialLoad = true

export const getPageConfig = (pathname: string): TPage => {
  //
  const pageConfig = getPageConfigByPath(pathname)

  if (!pageConfig || (pageConfig.disableDirectEnter && initialLoad)) {
    window.location.assign(getPageConfigByKey(PageKey.RootPage).path)
    return null
  }

  initialLoad = false
  return pageConfig
}
