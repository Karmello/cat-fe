import pageConfig from 'client/pageConfig'
import { PageKey, TPageConfig } from 'utils'

export default (pageKey: PageKey): TPageConfig => pageConfig[String(pageKey)]
