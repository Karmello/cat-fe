import { connect } from 'react-redux'
import { Dispatch } from 'redux'

import { READ_QUESTIONS_MAX, IRequestQuery } from 'shared/utils/index'
import { TStore, TBrowseQuestionsFormValues } from 'utils/index'
import { resetQuestionsData, setAppModalQuestionId, toggleLoading } from 'client/store/actions'
import { readQuestionsRequest } from 'client/http/index'

const getRequestParams = (
  pageNo: number,
  formValues: TBrowseQuestionsFormValues
): IRequestQuery => ({
  query: { userId: undefined },
  skip: (Number(pageNo) - 1) * READ_QUESTIONS_MAX,
  limit: READ_QUESTIONS_MAX,
  sort: { timestamp: -1 },
  // sort: { answeredTimes: -1 },
})

export default connect(
  (store: TStore) => ({
    remoteData: store.remoteData,
  }),
  (dispatch: Dispatch) => ({
    resetQuestionsData: () => dispatch(resetQuestionsData()),
    onItemClick: (index: number, _id: string) => dispatch(setAppModalQuestionId(_id)),
    getMakeReqMethod: (setPageNo, setTabNum) => (
      pageNo: number,
      formValues: TBrowseQuestionsFormValues
    ) =>
      readQuestionsRequest(getRequestParams(pageNo, formValues)).then(res => {
        dispatch(toggleLoading(false))
        setPageNo(pageNo)
        setTabNum(2)
      }),
  })
)
