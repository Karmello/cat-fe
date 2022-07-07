/*eslint indent: "off"*/

import { QUESTION_KEYWORDS_MAX_LENGTH, Filter, SortBy } from 'shared/utils/index'
import { checkMaxLength } from 'client/validation/index'
import { submitBrowseQuestionsForm } from 'client/helpers/index'

export const onFilterChangeHandler = (setFieldValue, setActivePage, filter: Filter, sortBy: SortBy) => {
  setFieldValue('filter', filter)
  setFieldValue('sortBy', sortBy)
  setActivePage(1)
}

export const getOnSortByChangeHandler =
  (disabled: boolean, setFieldValue, setActivePage) =>
  (e, { value }) => {
    if (disabled) return
    setFieldValue('sortBy', value)
    setActivePage(1)
    submitBrowseQuestionsForm()
  }

export const getOnKeywordsClearClickHandler =
  (isSubmitting: boolean, keywords: string, setFieldValue, setActivePage) =>
  (e, { value }) => {
    if (isSubmitting || !keywords) return
    setFieldValue('keywords', '')
    setActivePage(1)
    submitBrowseQuestionsForm()
  }

export const getOnKeywordsChangeHandler =
  (setFieldValue, setFieldError) =>
  (e, { value }) => {
    const err = checkMaxLength(QUESTION_KEYWORDS_MAX_LENGTH)(value)
    setFieldError('keywords', err || undefined)
    setFieldValue('keywords', value)
  }

export const getOnKeywordsModeChangeHandler =
  (isSubmitting: boolean, keywords: string, setFieldValue, setActivePage) =>
  (e, { value }) => {
    if (!keywords || isSubmitting) return
    setFieldValue('keywordsMode', value)
    setActivePage(1)
    submitBrowseQuestionsForm()
  }

export const getOnSubmitClickHandler = setActivePage => () => setActivePage(1)
