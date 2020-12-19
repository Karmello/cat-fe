import { READ_QUESTIONS_MAX, Filter } from 'shared/utils/index'
import { TRemoteData, SortBy } from 'utils/index'

import getQuestionsReqParams from './index'

describe('getQuestionsReqParams helper', () => {
  it('should return proper object', () => {
    expect(
      getQuestionsReqParams(
        {
          filter: Filter.Created,
          sortBy: SortBy.DateCreated,
          keywords: '',
          keywordsMode: Filter.Any,
        },
        1,
        false,
        {} as TRemoteData
      )
    ).toEqual({
      userId: undefined,
      skip: 0,
      limit: READ_QUESTIONS_MAX,
      [SortBy.DateCreated]: -1,
      selfAnswered: 0,
      keywords: '',
      keywordsMode: undefined,
    })
  })
})
