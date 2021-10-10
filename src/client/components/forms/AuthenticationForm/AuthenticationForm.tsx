import React, { useEffect, useState } from 'react'
import { AxiosResponse } from 'axios'

import { authenticateUserRequest } from 'client/http/index'
import { TAuthenticationFormValues } from 'utils/index'
import View from './AuthenticationFormView'

const initialValues = {
  username: '',
  password: '',
}

const AuthenticationForm = ({ onAuthSuccess, isMakingRequest }) => {
  //
  const [authFormAsyncErrMsg, setAuthFormAsyncErrMsg] = useState<string>('')

  const onSubmit = (values: TAuthenticationFormValues) =>
    authenticateUserRequest(values)
      .then((res: AxiosResponse) => onAuthSuccess(res))
      .catch(err => setAuthFormAsyncErrMsg(err.response.data))

  useEffect(() => setAuthFormAsyncErrMsg(''), [])

  return (
    <View
      initialValues={initialValues}
      onSubmit={onSubmit}
      authFormAsyncErrMsg={authFormAsyncErrMsg}
      setAuthFormAsyncErrMsg={setAuthFormAsyncErrMsg}
      isMakingRequest={isMakingRequest}
    />
  )
}

export default AuthenticationForm
