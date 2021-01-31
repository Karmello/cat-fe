import { ActionName } from 'utils/index'
import toggleMakingRequest from './index'

describe('toggleMakingRequest action', () => {
  //
  it('should return proper object', () => {
    expect(toggleMakingRequest(true)).toEqual({
      type: ActionName.ToggleMakingRequest,
      payload: true,
    })
  })
})
