import { FunctionComponent } from 'react'
import find from 'lodash/find'
import findKey from 'lodash/findKey'

import pageConfig from 'client/pages/index'
import { PageKey, T_Page } from 'utils/index'

export const getPageComponentByPath = (path: string): FunctionComponent =>
  find(pageConfig, page => page.path === path).component

export const getPageConfigByKey = (pageKey: PageKey): T_Page => pageConfig[pageKey]

export const getPageKeyByPath = (path: string): PageKey =>
  findKey(pageConfig, page => page.path === path) as PageKey
