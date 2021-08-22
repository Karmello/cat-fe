import get from 'lodash/get'

import { IRequestQuery } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, TRemoteData } from 'utils/index'

export default (
  values: TBrowseQuestionsFormValues,
  pageNo: number,
  userFilter: { _id: string },
  remoteData: TRemoteData
): IRequestQuery => ({
  userId: userFilter ? userFilter._id : get(remoteData, 'user._id'),
  filter: values.filter,
  sortBy: values.sortBy,
  pageNo,
  keywords: get(values, 'keywords') || undefined,
  keywordsMode: values.keywords ? values.keywordsMode : undefined,
})
