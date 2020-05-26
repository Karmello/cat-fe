import { ActionName } from 'utils/index'
import resetQuestionsData from './index'

describe('resetQuestionsData action', () => {
  //
  it('should return proper object', () => {
    expect(resetQuestionsData()).toEqual({
      type: ActionName.ResetQuestionsData,
    })
  })
})
