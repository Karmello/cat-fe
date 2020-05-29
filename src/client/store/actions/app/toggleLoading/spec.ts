import { ActionName } from 'utils/index'
import toggleLoading from './index'

describe('toggleLoading action', () => {
  //
  it('should return proper object', () => {
    expect(toggleLoading(true)).toEqual({
      type: ActionName.ToggleLoading,
      payload: true,
    })
  })
})
