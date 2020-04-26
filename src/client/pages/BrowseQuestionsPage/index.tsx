import React, { useState, useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Link,
  Box,
} from '@material-ui/core'

import { readQuestionsRequest } from 'client/http'
import { getPageConfigByKey } from 'client/helpers'
import { storeFreshQuestion } from 'client/store/actions'
import { TStore, PageKey, TQuestionModel, READ_QUESTIONS_MAX } from 'utils/index'
import useGlobalStyles from 'client/styles'
import useStyles from './styles'
import Pagination from './Pagination'

type TProps = {
  isLoading: boolean
}

const BrowseQuestionsPage = ({ isLoading }: TProps) => {
  //
  const globalClasses = useGlobalStyles()
  const classes = useStyles()
  const { push } = useHistory()
  const dispatch = useDispatch()
  const [currentPageNum, setCurrentPageNum] = useState(1)

  const [questions, setQuestions] = useState<{ count: number; data: Array<TQuestionModel> }>({
    count: 0,
    data: [],
  })

  useEffect(() => {
    dispatch(storeFreshQuestion(null))
    readQuestionsRequest().then(res => setQuestions(res.data))
  }, [dispatch])

  const onPageChange = (pageNo: number) => {
    setCurrentPageNum(pageNo)
    readQuestionsRequest(pageNo).then(res => setQuestions(res.data))
  }

  const onItemClick = (_id: string) => () =>
    push(`${getPageConfigByKey(PageKey.QuestionPage).path}?_id=${_id}`)

  const numOfPages = Math.ceil(questions.count / READ_QUESTIONS_MAX)

  if (isLoading) {
    return (
      <div className={globalClasses.rightAligned}>
        <Pagination
          numOfPages={numOfPages}
          currentPageNum={currentPageNum}
          onPageChange={onPageChange}
        />
      </div>
    )
  } else {
    return (
      <>
        <div className={globalClasses.rightAligned}>
          <Pagination
            numOfPages={numOfPages}
            currentPageNum={currentPageNum}
            onPageChange={onPageChange}
          />
        </div>
        <Box component="span" display="block" p={1} />
        <TableContainer component={Paper}>
          <Table className={classes.table} aria-label="a table">
            <TableHead>
              <TableRow>
                <TableCell>No.</TableCell>
                <TableCell>Question</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {questions.data.map((item, i) => (
                <TableRow key={i}>
                  <TableCell>#{item.no}</TableCell>
                  <TableCell>
                    <Link
                      component="button"
                      onClick={onItemClick(item._id)}
                      style={{ textAlign: 'left' }}
                    >
                      {item.text}
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </>
    )
  }
}

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
}))(BrowseQuestionsPage)
