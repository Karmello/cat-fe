import pageConfig from 'client/components/pages/index'
import { PageKey } from 'utils/index'
import getPageByKey from './index'

describe('getPageByKey helper', () => {
  it('should return proper page', () => {
    expect(getPageByKey(PageKey.RootPage)).toEqual(pageConfig[PageKey.RootPage])
  })
})
