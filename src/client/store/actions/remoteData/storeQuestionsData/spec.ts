import { ActionName } from 'utils/index'
import { dbQuestionMock } from 'mocks/index'
import storeQuestionsData from './index'

describe('storeQuestionsData action', () => {
  //
  it('should return proper object', () => {
    expect(
      storeQuestionsData({
        count: 1,
        data: [dbQuestionMock],
      })
    ).toEqual({
      type: ActionName.StoreQuestionsData,
      payload: {
        count: 1,
        data: [dbQuestionMock],
      },
    })
  })
})
