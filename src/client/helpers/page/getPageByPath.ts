import find from 'lodash/find'

import pageConfig from 'client/components/pages/index'
import { TPage } from 'utils/index'

export default (path: string): TPage => find(pageConfig, page => page.path === path)
