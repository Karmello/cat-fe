import React, { ReactChild, ChangeEvent } from 'react'

import AntTabs from './AntTabs'
import AntTab from './AntTab'

import dict from './../dictionary'
import useStyles from './styles'

type TProps = {
  currentTabNum: number
  onChange: (event: ChangeEvent<{}>, index: number) => void
  children: Array<ReactChild>
}

export default ({ currentTabNum, onChange, children }: TProps) => {
  //
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <AntTabs value={currentTabNum - 1} onChange={onChange} aria-label="ant example">
        {dict.tabs.map((label, i) => (
          <AntTab key={i} label={label} />
        ))}
      </AntTabs>
      {children.map((child, i) => currentTabNum - 1 === i && <div key={i}>{child}</div>)}
    </div>
  )
}
