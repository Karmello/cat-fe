import pageConfig from 'client/page-config'
import { PageKey, PageConfig } from 'client/utils'

export default (pageKey: PageKey): PageConfig => pageConfig[String(pageKey)]
