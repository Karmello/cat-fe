import { ActionName, PageError } from 'utils/index'
import setError from './index'

describe('setError action', () => {
  //
  it('should return proper object', () => {
    expect(setError(PageError.NoSuchQuestionError)).toEqual({
      type: ActionName.SetError,
      payload: PageError.NoSuchQuestionError,
    })
  })
})
