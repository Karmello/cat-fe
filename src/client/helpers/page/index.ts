import { FunctionComponent } from 'react'
import find from 'lodash/find'
import findKey from 'lodash/findKey'

import pageConfig from 'client/components/pages/index'
import { PageKey, TPage } from 'utils/index'

export const getPageComponentByPath = (path: string): FunctionComponent =>
  find(pageConfig, page => page.path === path).component

export const getPageComponentByKey = (pageKey: PageKey): FunctionComponent =>
  pageConfig[pageKey].component

export const getPageConfigByKey = (pageKey: PageKey): TPage => pageConfig[pageKey]

export const getPageConfigByPath = (path: string): TPage =>
  find(pageConfig, page => page.path === path)

export const getPageKeyByPath = (path: string): PageKey =>
  findKey(pageConfig, page => page.path === path) as PageKey
