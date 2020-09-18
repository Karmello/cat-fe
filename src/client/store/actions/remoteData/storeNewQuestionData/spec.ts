import { ActionName } from 'utils/index'
import { dbQuestionMock } from 'mocks/index'
import storeNewQuestionData from './index'

describe('storeNewQuestionData action', () => {
  //
  it('should return proper object', () => {
    expect(storeNewQuestionData(dbQuestionMock)).toEqual({
      type: ActionName.StoreNewQuestionData,
      payload: dbQuestionMock,
    })
  })
})
