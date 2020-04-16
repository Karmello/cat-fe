import React from 'react'
import { CssBaseline, Container } from '@material-ui/core'

import { Question } from 'client/components'
import { Env } from 'utils/index'

const { REACT_APP_ENV } = process.env

const App = () => {
  return (
    <div id="App" style={REACT_APP_ENV === Env.Local ? { visibility: 'hidden' } : {}}>
      <CssBaseline />
      <Container maxWidth="md">
        <Question />
      </Container>
    </div>
  )
}

export default App
