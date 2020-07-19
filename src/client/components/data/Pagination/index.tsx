import React, { useState, ReactNode } from 'react'
import { Grid, Box } from '@material-ui/core'
import { Pagination as MaterialPagination } from '@material-ui/lab'

import useGlobalStyles from 'client/styles'
import { TABLE_PAGINATION_MIN_PAGES } from 'utils/index'

type TProps = {
  numOfPages: number
  children: ReactNode
  onChange?: (pageNo: number) => Promise<any>
}

const Pagination = ({ numOfPages, children, onChange }: TProps) => {
  //
  const [pageNumber, setPageNumber] = useState(1)
  const globalClasses = useGlobalStyles()

  const onPageChange = (pageNo: number) => {
    setPageNumber(pageNo)
    if (onChange) return new Promise(resolve => onChange(pageNo).then(resolve))
  }

  const renderPagination = () => (
    <div className={globalClasses.rightAligned}>
      <MaterialPagination
        page={pageNumber}
        count={numOfPages}
        size="large"
        onChange={(e, n) => onPageChange(n)}
      />
    </div>
  )

  const showNavigation = numOfPages >= TABLE_PAGINATION_MIN_PAGES

  return (
    <Grid container direction="column">
      {showNavigation && (
        <Box mb={2}>
          <Grid item>{renderPagination()}</Grid>
        </Box>
      )}
      <Grid item>{children}</Grid>
      {showNavigation && (
        <Box mt={2}>
          <Grid item>{renderPagination()}</Grid>
        </Box>
      )}
    </Grid>
  )
}

export default Pagination
