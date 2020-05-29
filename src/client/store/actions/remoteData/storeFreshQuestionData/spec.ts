import { ActionName } from 'utils/index'
import { dbQuestionMock } from 'mocks/index'
import storeFreshQuestionData from './index'

describe('storeFreshQuestionData action', () => {
  //
  it('should return proper object', () => {
    expect(storeFreshQuestionData(dbQuestionMock)).toEqual({
      type: ActionName.StoreFreshQuestionData,
      payload: dbQuestionMock,
    })
  })
})
