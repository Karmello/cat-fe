import React from 'react'
import { Pagination as MaterialPagination } from '@material-ui/lab'

type TProps = {
  numOfPages: number
  currentPageNum: number
  onPageChange: (pageNo: number) => void
}

const Pagination = ({ numOfPages, currentPageNum, onPageChange }: TProps) => (
  <MaterialPagination
    page={currentPageNum}
    count={numOfPages}
    size="large"
    onChange={(e, n) => onPageChange(n)}
  />
)

export default Pagination
