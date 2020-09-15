import { ActionName, AppSnackBarType } from 'utils/index'
import toggleSnackBar from './index'

describe('toggleSnackBar action', () => {
  //
  it('should return proper object when no args', () => {
    expect(toggleSnackBar()).toEqual({
      type: ActionName.ToggleSnackBar,
      payload: {
        type: null,
        msg: '',
      },
    })
  })

  it('should return proper object', () => {
    expect(toggleSnackBar(AppSnackBarType.Info, 'message')).toEqual({
      type: ActionName.ToggleSnackBar,
      payload: {
        type: AppSnackBarType.Info,
        msg: 'message',
      },
    })
  })
})
