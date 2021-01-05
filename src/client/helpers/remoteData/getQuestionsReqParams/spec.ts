import { Filter, SortBy } from 'shared/utils/index'
import { TRemoteData } from 'utils/index'

import getQuestionsReqParams from './index'

describe('getQuestionsReqParams helper', () => {
  it('should return proper object', () => {
    expect(
      getQuestionsReqParams(
        {
          userFilter: null,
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
      filter: Filter.Created,
      userId: undefined,
      pageNo: 1,
      sortBy: 'timestamp',
      keywords: undefined,
      keywordsMode: undefined,
    })
  })
})
