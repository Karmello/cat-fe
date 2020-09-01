import React, { useState } from 'react'
import { Dispatch } from 'redux'
import { Table as MaterialTable, TableBody, TableContainer, Paper } from '@material-ui/core'

import { setCurrentQuestionId } from 'client/store/actions'
import { TRemoteData } from 'utils/index'
import Item from './Item'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
}

const QuestionList = ({ dispatch, remoteData }: TProps) => {
  //
  const [selectedItemIndex, setSelectedItemIndex] = useState(-1)

  const onItemClick = (index: number, _id: string) => dispatch(setCurrentQuestionId(_id))

  return (
    <TableContainer component={Paper}>
      <MaterialTable aria-label="a table">
        <TableBody>
          {remoteData.questions.data.map((item, i) => (
            <Item
              key={i}
              index={i}
              selected={selectedItemIndex === i}
              data={item}
              loggedIn={Boolean(remoteData.user)}
              onClick={(index, _id) => {
                setSelectedItemIndex(index)
                onItemClick(index, _id)
              }}
            />
          ))}
        </TableBody>
      </MaterialTable>
    </TableContainer>
  )
}

export default QuestionList
