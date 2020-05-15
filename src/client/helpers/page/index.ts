import find from 'lodash/find'

import pageConfig from 'client/components/pages/index'
import { PageKey, TPage } from 'utils/index'

export const getPageByKey = (pageKey: PageKey): TPage => pageConfig[pageKey]

export const getPageByPath = (path: string): TPage => find(pageConfig, page => page.path === path)
