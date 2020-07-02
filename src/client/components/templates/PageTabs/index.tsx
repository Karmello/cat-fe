import React, { useEffect, useState, ChangeEvent, ReactNode } from 'react'
import { Box } from '@material-ui/core'

import useGlobalStyles from 'client/styles'
import { TABLE_PAGINATION_MIN_PAGES } from 'utils/index'

import Tabs from './Tabs'
import Pagination from './Pagination'

type TProps = {
  tabs: string[]
  numOfPages: number
  showContent: boolean
  children: ReactNode
  onTabChangeCb?: (event: ChangeEvent<{}>, tabIndex: number) => void
  onPageChangeCb?: (pageNo: number, currentTabNum: number) => void
}

const PageTabs = ({
  numOfPages,
  showContent,
  tabs,
  children,
  onTabChangeCb,
  onPageChangeCb,
}: TProps) => {
  //
  const [currentTabNum, setCurrentTabNum] = useState(1)
  const [currentTablePageNum, setCurrentTablePageNum] = useState(1)
  const [showTopPagination, setShowTopPagination] = useState(false)

  const globalClasses = useGlobalStyles()

  useEffect(() => {
    if (numOfPages > 1) setShowTopPagination(true)
  }, [numOfPages])

  const onTabChange = (event: ChangeEvent<{}>, tabIndex: number) => {
    setShowTopPagination(false)
    setCurrentTabNum(tabIndex + 1)
    setCurrentTablePageNum(1)
    if (onTabChangeCb) onTabChangeCb(event, tabIndex)
  }

  const onPageChange = (pageNo: number) => {
    setCurrentTablePageNum(pageNo)
    if (onPageChangeCb) onPageChangeCb(pageNo, currentTabNum)
  }

  const renderPagination = () => {
    if (numOfPages < TABLE_PAGINATION_MIN_PAGES) return null
    return (
      <div className={globalClasses.rightAligned}>
        <Pagination
          numOfPages={numOfPages}
          currentPageNum={currentTablePageNum}
          onPageChange={onPageChange}
        />
      </div>
    )
  }

  return (
    <Tabs tabs={tabs} currentTabNum={currentTabNum} onChange={onTabChange}>
      {tabs.map((tab, i) => (
        <div key={i}>
          {showTopPagination && renderPagination()}
          {showContent && (
            <>
              <Box component="span" display="block" p={1} />
              {children[i] || children}
              <Box component="span" display="block" p={1} />
              {renderPagination()}
            </>
          )}
        </div>
      ))}
    </Tabs>
  )
}

export default PageTabs
