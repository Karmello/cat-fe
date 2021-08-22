import { QUESTION_KEYWORDS_MAX_LENGTH } from 'shared/utils/index'
import { checkMaxLength } from 'client/validation/index'
import { submitBrowseQuestionsForm } from 'client/helpers/index'

export const onFilterChangeHandler = (setFieldValue, setActivePage, filter, sortBy) => {
  setFieldValue('filter', filter)
  setFieldValue('sortBy', sortBy)
  setActivePage(1)
}

export const getOnSortByChangeHandler = (setFieldValue, setActivePage) => (e, { value }) => {
  setFieldValue('sortBy', value)
  setActivePage(1)
  submitBrowseQuestionsForm()
}

export const getOnKeywordsClearClickHandler = (setFieldValue, setActivePage) => (e, { value }) => {
  setFieldValue('keywords', '')
  setActivePage(1)
  submitBrowseQuestionsForm()
}

export const getOnKeywordsChangeHandler = (setFieldValue, setFieldError) => (e, { value }) => {
  const err = checkMaxLength(QUESTION_KEYWORDS_MAX_LENGTH)(value)
  setFieldError('keywords', err || undefined)
  setFieldValue('keywords', value)
}

export const getOnKeywordsModeChangeHandler = (setFieldValue, setActivePage) => (e, { value }) => {
  setFieldValue('keywordsMode', value)
  setActivePage(1)
  submitBrowseQuestionsForm()
}

export const getOnSubmitClickHandler = setActivePage => () => setActivePage(1)
