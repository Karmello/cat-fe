import React, { useState } from 'react'
import { reduxForm } from 'redux-form'

import Form from './components/Form'
import Preview from './components/Preview'

const NewQuestion = () => {
  //
  const [currentViewNum, setCurrentViewNum] = useState(1)

  const onValidationSuccess = () => {
    setCurrentViewNum(2)
  }

  const onBackButtonClick = () => {
    setCurrentViewNum(1)
  }

  const ReduxForm = reduxForm({
    form: 'askQuestionForm',
    initialValues: { options: { multipleChoice: false } },
  })(props => <Form onValidationSuccess={onValidationSuccess} {...props} />)

  switch (currentViewNum) {
    case 1:
      return <ReduxForm />
    case 2:
      return <Preview onBackButtonClick={onBackButtonClick} />
  }
}

export default NewQuestion
