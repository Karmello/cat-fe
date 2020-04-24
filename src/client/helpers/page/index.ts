import find from 'lodash/find'

import pageConfig from 'client/pages/index'

export const getPageByPath = (path: string) => find(pageConfig, page => page.path === path)
