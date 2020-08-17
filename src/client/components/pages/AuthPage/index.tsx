import React, { FunctionComponent } from 'react'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { AxiosResponse } from 'axios'

import { getPageByKey } from 'client/helpers/index'
import { TStore, TForm, PageKey } from 'utils/index'

import View from './View'

const AuthPage: FunctionComponent = () => {
  //
  const { push } = useHistory()

  const handleReqSuccess = (res: AxiosResponse) => {
    push(getPageByKey(PageKey.HomePage).path)
  }

  return <View onAuthSuccess={handleReqSuccess} />
}

export default connect((store: TStore) => ({}))(AuthPage)
