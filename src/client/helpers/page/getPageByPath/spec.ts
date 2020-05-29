import pageConfig from 'client/components/pages/index'
import { PageKey } from 'utils/index'
import getPageByPath from './index'

describe('getPageByPath helper', () => {
  it('should return proper page', () => {
    expect(getPageByPath(pageConfig[PageKey.RootPage].path)).toEqual(pageConfig[PageKey.RootPage])
  })
})
