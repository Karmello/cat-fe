import find from 'lodash/find'

import pageConfig from 'client/page-config'
import { TPageConfig } from 'client/utils'

export default (path: string): TPageConfig => find(pageConfig, page => page.path === path)
