import React, { FunctionComponent } from 'react'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { AxiosResponse } from 'axios'

import { IUser } from 'shared/utils/index'
import { getPageByKey } from 'client/helpers/index'
import { TStore, TForm, PageKey, FormName } from 'utils/index'

import View from './View'

type TProps = {
  form: TForm
  userData: IUser
}

const AuthPage: FunctionComponent<TProps> = ({ form, userData }: TProps) => {
  //
  const { push } = useHistory()

  const handleReqSuccess = (res: AxiosResponse) => {
    push(getPageByKey(PageKey.HomePage).path)
  }

  return <View onAuthSuccess={handleReqSuccess} />
}

export default connect((store: TStore) => ({
  form: store.form,
  userData: store.remoteData.user,
}))(AuthPage)
