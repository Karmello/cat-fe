import React, { ReactChild, ChangeEvent } from 'react'

import AntTabs from './AntTabs'
import AntTab from './AntTab'

import dict from './../dictionary'
import useStyles from './styles'

type TProps = {
  loggedIn: boolean
  currentTabNum: number
  onChange: (event: ChangeEvent<{}>, index: number) => void
  children: ReactChild[]
}

export default ({ loggedIn, currentTabNum, onChange, children }: TProps) => {
  //
  const classes = useStyles()
  let keys = Object.keys(dict.tabs)
  if (!loggedIn) keys = keys.slice(0, 2)

  return (
    <div className={classes.root}>
      <AntTabs value={currentTabNum - 1} onChange={onChange} aria-label="ant example">
        {keys.map((key, i) => (
          <AntTab key={i} label={dict.tabs[key]} />
        ))}
      </AntTabs>
      {children.map((child, i) => currentTabNum - 1 === i && <div key={i}>{child}</div>)}
    </div>
  )
}
