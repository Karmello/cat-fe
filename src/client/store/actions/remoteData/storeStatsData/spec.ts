import { ActionName } from 'utils/index'
import storeStatsData from './index'

describe('storeStatsData action', () => {
  //
  it('should return proper object', () => {
    expect(
      storeStatsData({
        count: {
          users: 100,
          questions: 100,
          answers: 100,
          females: 50,
          males: 50,
        },
      })
    ).toEqual({
      type: ActionName.StoreStatsData,
      payload: {
        count: {
          users: 100,
          questions: 100,
          answers: 100,
          females: 50,
          males: 50,
        },
      },
    })
  })
})
