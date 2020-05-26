import { ActionName } from 'utils/index'
import setAppModalQuestionId from './index'

describe('setAppModalQuestionId action', () => {
  //
  it('should return proper object', () => {
    expect(setAppModalQuestionId('1234')).toEqual({
      type: ActionName.SetAppModalQuestionId,
      payload: '1234',
    })
  })
})
