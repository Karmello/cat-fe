import { MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS, T_CreateQuestionFormValues } from 'utils/index'
import initialValues from './initialValues'

export const onAddAnswerClick = (currentNumOfAnswers: number, setCurrentNumOfAnswers) => {
  if (currentNumOfAnswers < MAX_NUM_OF_ANSWERS) {
    setCurrentNumOfAnswers(currentNumOfAnswers + 1)
  }
}

export const onRemoveAnswerClick = (currentNumOfAnswers: number, setCurrentNumOfAnswers) => {
  if (currentNumOfAnswers > MIN_NUM_OF_ANSWERS) {
    setCurrentNumOfAnswers(currentNumOfAnswers - 1)
  }
}

export const onResetButtonClick = (setCurrentNumOfAnswers, reset) => () => {
  setCurrentNumOfAnswers(Object.keys(initialValues.answers).length)
  reset()
}

export const onPreviewButtonClick = (handleSubmit, onValidationSuccess) =>
  handleSubmit(() => onValidationSuccess())

export const onValidationSuccess = setCurrentViewNum => () => {
  setCurrentViewNum(2)
}

export const onBackButtonClick = setCurrentViewNum => () => {
  setCurrentViewNum(1)
}

export const onSubmitButtonClick = (formValues: T_CreateQuestionFormValues) => () => {
  alert(JSON.stringify(formValues))
}
