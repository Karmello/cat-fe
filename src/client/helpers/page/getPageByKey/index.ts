import pageConfig from 'client/components/pages/index'
import { PageKey, TPage } from 'utils/index'

export default (pageKey: PageKey): TPage => pageConfig[String(pageKey)]
