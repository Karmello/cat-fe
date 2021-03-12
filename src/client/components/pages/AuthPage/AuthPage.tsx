import React, { FunctionComponent } from 'react'
import { connect } from 'react-redux'
import { AxiosResponse } from 'axios'

import { navigateTo } from 'client/helpers/index'
import { PageKey } from 'utils/index'

import View from './AuthPage.view'

const AuthPage: FunctionComponent = () => {
  //
  const handleReqSuccess = (res: AxiosResponse) => navigateTo(PageKey.HomePage)
  return <View onAuthSuccess={handleReqSuccess} />
}

export default connect()(AuthPage)
