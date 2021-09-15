import find from 'lodash/find'

import pageConfig from 'client/components/pages/index'
import { TPageConfig } from 'utils/index'

export default (path: string): TPageConfig => find(pageConfig, page => page.path === path)
