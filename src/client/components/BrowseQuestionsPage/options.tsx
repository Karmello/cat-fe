import React from 'react'
import { useDispatch } from 'react-redux'
import { Button, Form, Divider, Header, Label, Icon } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { Filter, QUESTION_KEYWORDS_MAX_LENGTH, SortBy } from 'atw-shared/utils'
import {
  BROWSE_QUESTIONS_FORM_CONFIG,
  SORT_OPTIONS,
  BrowseQuestionsFormValues,
  FormName,
} from 'client/utils'
import { MyDivider } from 'client/components'
import { storeFormState } from 'client/store/actions'
import { submitBrowseQuestionsForm } from 'client/helpers'
import { useStoreData } from 'client/hooks'
import dict from 'client/dictionary'

import {
  getOnSortByChangeHandler,
  getOnKeywordsClearClickHandler,
  getOnKeywordsChangeHandler,
  getOnKeywordsModeChangeHandler,
  getOnSubmitClickHandler,
} from './handlers'

import { useContext } from './context'

type Props = {
  formikProps: FormikProps<BrowseQuestionsFormValues>
}

const Options = ({ formikProps }: Props) => {
  //
  const dispatch = useDispatch()
  const { form } = useStoreData()
  const { isLoading, setActivePage } = useContext()

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]

  const { values, setFieldValue, setFieldError, setValues } = formikProps
  const { sortOptions } = BROWSE_QUESTIONS_FORM_CONFIG.find(
    c => c.filter === values.filter
  )
  const disabled = sortOptions.length === 1 || isLoading

  const onUserFilterClear = () => {
    const formState = {
      ...browseQuestionsForm,
      userFilter: null,
      sortBy: SortBy.DateCreated,
    }
    setActivePage(1)
    setValues(formState)
    dispatch(storeFormState(FormName.BrowseQuestionsForm, formState))
    submitBrowseQuestionsForm()
  }

  return (
    <>
      {values.userFilter && (
        <div style={{ textAlign: 'right' }}>
          <Label size="large">
            {values.userFilter.username}
            <Icon name="delete" onClick={onUserFilterClear} />
          </Label>
          <MyDivider height="5px" />
        </div>
      )}
      {sortOptions.length > 1 && (
        <>
          <Header
            as="label"
            content={dict.browseQuestionsPage.fields.sort.label}
            style={{ fontSize: '13px', fontWeight: 'bold' }}
          />
          <MyDivider height="5px" />
          <Form.Group inline>
            {sortOptions.map((value, i) => (
              <Form.Radio
                key={i}
                name="sortBy"
                label={SORT_OPTIONS[value].label}
                value={SORT_OPTIONS[value].value}
                checked={values.sortBy === SORT_OPTIONS[value].value}
                onChange={getOnSortByChangeHandler(
                  disabled,
                  setFieldValue,
                  setActivePage
                )}
              />
            ))}
          </Form.Group>
          <Divider section />
        </>
      )}
      <div style={{ display: 'flex', alignItems: 'flex-end', marginBottom: '15px' }}>
        <div style={{ flex: 1 }}>
          <Form.Input
            name="keywords"
            label={dict.browseQuestionsPage.fields.keywords.label}
            placeholder={dict.browseQuestionsPage.fields.keywords.placeholder}
            value={values.keywords}
            onChange={getOnKeywordsChangeHandler(setFieldValue, setFieldError)}
            autoComplete="off"
            maxLength={QUESTION_KEYWORDS_MAX_LENGTH}
          />
        </div>
        <div style={{ marginLeft: '10px' }}>
          <Button
            type="button"
            basic
            onClick={getOnKeywordsClearClickHandler(
              isLoading,
              values.keywords,
              setFieldValue,
              setActivePage
            )}
            style={{ height: '38px' }}
          >
            {dict.browseQuestionsPage.buttons.clear}
          </Button>
        </div>
      </div>
      <Header
        as="label"
        content={dict.browseQuestionsPage.fields.mustInclude.label}
        style={{ fontSize: '13px', fontWeight: 'bold' }}
      />
      <MyDivider height="5px" />
      <Form.Group inline>
        {[
          dict.browseQuestionsPage.fields.mustInclude.options.all,
          dict.browseQuestionsPage.fields.mustInclude.options.any,
        ].map((label, i) => {
          const radioValues = [Filter.All, Filter.Any]
          return (
            <Form.Radio
              key={i}
              name="keywordsMode"
              label={label}
              value={radioValues[Number(i)]}
              checked={values.keywordsMode === radioValues[Number(i)]}
              onChange={getOnKeywordsModeChangeHandler(
                isLoading,
                values.keywords,
                setFieldValue,
                setActivePage
              )}
            />
          )
        })}
      </Form.Group>
      <Divider section />
      <Button
        id="hiddenSearchQuestionsButton"
        type="submit"
        style={{ display: 'none' }}
      />
      <Button
        type="submit"
        floated="right"
        color="blue"
        loading={isLoading}
        onClick={getOnSubmitClickHandler(setActivePage)}
      >
        {dict.browseQuestionsPage.buttons.search}
      </Button>
    </>
  )
}

export default Options
