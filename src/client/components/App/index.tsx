import React from 'react'

import { Env } from 'utils/index'
import styles from './styles.module.css'

const { REACT_APP_ENV } = process.env

const App = () => {
  return (
    <div
      id="App"
      style={REACT_APP_ENV === Env.Local ? { visibility: 'hidden' } : {}}
      className={styles.App}
    >
      app
    </div>
  )
}

export default App
