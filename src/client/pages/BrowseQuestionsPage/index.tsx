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
} from '@material-ui/core'

import { readQuestionsRequest } from 'client/http'
import { getPageConfigByKey } from 'client/helpers'
import { storeFreshQuestion } from 'client/store/actions'
import { TStore, PageKey } from 'utils/index'
import useStyles from './styles'

type TProps = {
  isLoading: boolean
}

const BrowseQuestionsPage = ({ isLoading }: TProps) => {
  //
  const classes = useStyles()
  const { push } = useHistory()
  const dispatch = useDispatch()
  const [data, setData] = useState([])

  useEffect(() => {
    dispatch(storeFreshQuestion(null))
    readQuestionsRequest().then(res => setData(res.data))
  }, [dispatch])

  if (isLoading || data.length === 0) return null

  const onItemClick = (_id: string) => () =>
    push(`${getPageConfigByKey(PageKey.QuestionPage).path}?_id=${_id}`)

  return (
    <TableContainer component={Paper}>
      <Table className={classes.table} size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            <TableCell>Question</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item, i) => (
            <TableRow key={i}>
              <TableCell>
                <Link component="button" onClick={onItemClick(item._id)}>
                  {item.text}
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
}))(BrowseQuestionsPage)
