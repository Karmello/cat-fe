import React, { useEffect, useState, FunctionComponent } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { Question } from 'client/components'
import { readQuestionRequest } from 'client/http'
import { TStore, TQuestionModel } from 'utils/index'

type TProps = {
  loading: boolean
  freshData: TQuestionModel
}

const QuestionPage: FunctionComponent<TProps> = ({ loading, freshData }) => {
  //
  const [data, setData] = useState(null)
  const { search } = useLocation()
  const dispatch = useDispatch()

  const { _id } = qs.parse(search.substring(1))

  useEffect(() => {
    if (!freshData) readQuestionRequest(_id).then(res => setData(res.data))
  }, [dispatch, freshData, _id])

  if (freshData) {
    return <Question inputData={freshData} />
  }

  if (data && !loading) {
    return <Question inputData={data} />
  }

  return null
}

export default connect((store: TStore) => ({
  loading: store.app.isLoading,
  freshData: store.remoteData.freshQuestion,
}))(QuestionPage)
