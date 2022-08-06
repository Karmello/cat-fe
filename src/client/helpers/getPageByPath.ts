import find from 'lodash/find'

import pageConfig from 'client/setup/page-config'
import { PageConfig } from 'client/utils'

export default (path: string): PageConfig => find(pageConfig, page => page.path === path)
