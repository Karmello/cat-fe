import React, { useState } from 'react'
import { connect } from 'react-redux'

import { TSaveUserFormValues, TStore } from 'utils/index'

import View from './View'

const SaveUserForm = props => {
  //
  const { onRegisterButtonClick } = props

  const [formValues, setFormValues] = useState<TSaveUserFormValues>({
    email: '',
    username: '',
    password: '',
    dateOfBirth: '',
    country: '',
  })

  const handleChange = (e, { name, value }) => setFormValues({ ...formValues, [name]: value })
  const handleSubmit = () => onRegisterButtonClick(formValues)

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
}))(SaveUserForm)
