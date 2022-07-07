import React, { useEffect, useState } from 'react'

import { authenticateUserRequest } from 'client/http/index'
import { TAuthenticationFormValues } from 'utils/index'
import View from './AuthenticationFormView'

type TProps = {
  onAuthSuccess: () => void
  isMakingRequest: boolean
}

const initialValues = {
  username: '',
  password: '',
}

const AuthenticationForm = ({ onAuthSuccess, isMakingRequest }: TProps) => {
  //
  const [authFormAsyncErrMsg, setAuthFormAsyncErrMsg] = useState<string>('')

  const onSubmit = (values: TAuthenticationFormValues) =>
    authenticateUserRequest(values)
      .then(() => onAuthSuccess())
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
