import React, { useState, ChangeEvent } from 'react'
import { Tabs as MaterialTabs, Tab as MaterialTab } from '@material-ui/core'

import { useRootStyles, withTabsStyles, withTabStyles } from './styles'

type TProps = {
  tabs: string[]
  children: (currentTabNum: number, setCurrentTabNum: (currentTabNum: number) => void) => any
  onChange?: (event: ChangeEvent<{}>, tabIndex: number) => Promise<any>
}

interface StyledTabProps {
  label: string
}

const StyledTabs = withTabsStyles(MaterialTabs)
const StyledTab = withTabStyles((props: StyledTabProps) => <MaterialTab disableRipple {...props} />)

const Tabs = ({ tabs, children, onChange }: TProps) => {
  //
  const [currentTabNum, setCurrentTabNum] = useState<number>(1)
  const rootClasses = useRootStyles()

  const onTabChange = (event: ChangeEvent<{}>, tabIndex: number): Promise<any> => {
    setCurrentTabNum(tabIndex + 1)
    if (onChange) return new Promise(resolve => onChange(event, tabIndex).then(resolve))
  }

  return (
    <div className={rootClasses.root}>
      <StyledTabs value={currentTabNum - 1} onChange={onTabChange} aria-label="ant example">
        {tabs.map((label, i) => (
          <StyledTab key={i} label={label} />
        ))}
      </StyledTabs>
      {children(currentTabNum, setCurrentTabNum)}
    </div>
  )
}

export default Tabs
