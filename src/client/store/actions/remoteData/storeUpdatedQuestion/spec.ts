import { ActionName } from 'utils/index'
import { dbQuestionMock } from 'mocks/index'
import storeUpdatedQuestion from './index'

describe('storeUpdatedQuestion action', () => {
  //
  it('should return proper object', () => {
    expect(storeUpdatedQuestion(dbQuestionMock)).toEqual({
      type: ActionName.StoreUpdatedQuestion,
      payload: dbQuestionMock,
    })
  })
})
