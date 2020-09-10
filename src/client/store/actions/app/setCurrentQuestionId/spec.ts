import { ActionName } from 'utils/index'
import setCurrentQuestionId from './index'

describe('setCurrentQuestionId action', () => {
  //
  it('should return proper object', () => {
    expect(setCurrentQuestionId('1234')).toEqual({
      type: ActionName.SetCurrentQuestionId,
      payload: '1234',
    })
  })
})
