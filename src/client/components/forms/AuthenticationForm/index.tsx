import React, { useState } from 'react'
import { connect } from 'react-redux'

import { TStore, TAuthenticationFormValues } from 'utils/index'

import View from './View'

const AuthenticationForm = props => {
  //
  const { onLoginButtonClick } = props

  const [formValues, setFormValues] = useState<TAuthenticationFormValues>({
    username: '',
    password: '',
  })

  const handleChange = (e, { name, value }) => setFormValues({ ...formValues, [name]: value })
  const handleSubmit = () => onLoginButtonClick(formValues)

  return (
    <View
      {...props}
      formValues={formValues}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
    />
  )
}

export default connect((store: TStore) => ({
  isAppLoading: store.app.isLoading,
}))(AuthenticationForm)
