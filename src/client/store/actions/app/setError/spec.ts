import { AppError } from 'shared/utils/index'
import { ActionName } from 'utils/index'
import setError from './index'

describe('setError action', () => {
  //
  it('should return proper object', () => {
    expect(setError(AppError.NoSuchQuestionError)).toEqual({
      type: ActionName.SetError,
      payload: AppError.NoSuchQuestionError,
    })
  })
})
