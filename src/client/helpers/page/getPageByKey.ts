import pageConfig from 'client/components/pages/index'
import { PageKey, TPageConfig } from 'utils/index'

export default (pageKey: PageKey): TPageConfig => pageConfig[String(pageKey)]
