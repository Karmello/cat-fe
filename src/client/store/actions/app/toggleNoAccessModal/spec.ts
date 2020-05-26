import { ActionName } from 'utils/index'
import toggleNoAccessModal from './index'

describe('toggleNoAccessModal action', () => {
  //
  it('should return proper object', () => {
    expect(toggleNoAccessModal(false)).toEqual({
      type: ActionName.ToggleNoAccessModal,
      payload: false,
    })
  })
})
