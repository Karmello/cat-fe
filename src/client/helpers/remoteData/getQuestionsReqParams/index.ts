import get from 'lodash/get'

import { IRequestQuery } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, TRemoteData } from 'utils/index'

export default (
  values: TBrowseQuestionsFormValues,
  pageNo: number,
  filterByOtherUser: boolean,
  remoteData: TRemoteData
): any => ({
  userId: filterByOtherUser ? get(remoteData, 'profileUser._id') : undefined,
  filter: values.filter,
  sortBy: values.sortBy,
  pageNo,
  keywords: get(values, 'keywords'),
  keywordsMode: values.keywords ? values.keywordsMode : undefined,
})
