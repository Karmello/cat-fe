import { ActionName, PageKey } from 'utils/index'
import switchPage from './index'

describe('switchPage action', () => {
  //
  it('should return proper object', () => {
    expect(switchPage(PageKey.RootPage)).toEqual({
      type: ActionName.SwitchPage,
      payload: PageKey.RootPage,
    })
  })
})
