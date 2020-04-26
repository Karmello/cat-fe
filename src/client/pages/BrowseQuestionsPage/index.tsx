import React, { useState, useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Box } from '@material-ui/core'

import { storeFreshQuestionData, resetQuestionsData } from 'client/store/actions'
import { readQuestionsRequest } from 'client/http'
import { Question } from 'client/components'
import { TStore, TQuestionModel, READ_QUESTIONS_MAX } from 'utils/index'
import useGlobalStyles from 'client/styles'
import Pagination from './Pagination'
import Table from './Table'
import Modal from './Modal'

type TProps = {
  isLoading: boolean
}

const BrowseQuestionsPage = ({ isLoading }: TProps) => {
  //
  const globalClasses = useGlobalStyles()
  const dispatch = useDispatch()
  const [currentPageNum, setCurrentPageNum] = useState(1)
  const [isModalOpen, toggleModalOpen] = useState(false)
  const [currentItemId, setCurrentItemId] = useState('')

  const [questions, setQuestions] = useState<{ count: number; data: Array<TQuestionModel> }>({
    count: 0,
    data: [],
  })

  useEffect(() => {
    dispatch(storeFreshQuestionData(null))
    readQuestionsRequest().then(res => setQuestions(res.data))
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onPageChange = (pageNo: number) => {
    setCurrentPageNum(pageNo)
    readQuestionsRequest(pageNo).then(res => setQuestions(res.data))
  }

  const onItemClick = (_id: string) => () => {
    setCurrentItemId(_id)
    toggleModalOpen(true)
  }

  const numOfPages = Math.ceil(questions.count / READ_QUESTIONS_MAX)

  return (
    <>
      <div className={globalClasses.rightAligned}>
        <Pagination
          numOfPages={numOfPages}
          currentPageNum={currentPageNum}
          onPageChange={onPageChange}
        />
      </div>
      {!isLoading && (
        <>
          <Modal isOpen={isModalOpen} onClose={() => toggleModalOpen(false)}>
            <Question inputData={questions.data.find(item => item._id === currentItemId)} />
          </Modal>
          <Box component="span" display="block" p={1} />
          {questions.data.length > 0 && <Table data={questions.data} onItemClick={onItemClick} />}
        </>
      )}
    </>
  )
}

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
}))(BrowseQuestionsPage)
