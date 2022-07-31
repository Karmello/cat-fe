import pageConfig from 'client/page-config'
import { PageKey, TPageConfig } from 'client/utils'

export default (pageKey: PageKey): TPageConfig => pageConfig[String(pageKey)]
