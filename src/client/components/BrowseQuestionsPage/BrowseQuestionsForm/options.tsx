import React from 'react'
import { Button, Form, Divider, Header } from 'semantic-ui-react'

import { Filter, QUESTION_KEYWORDS_MAX_LENGTH } from 'shared/utils/index'
import { BROWSE_QUESTIONS_FORM_CONFIG, SORT_OPTIONS, TBrowseQuestionsFormValues } from 'utils/index'
import { MyDivider } from 'client/components/index'
import dict from 'dictionary/index'

import {
  getOnSortByChangeHandler,
  getOnKeywordsClearClickHandler,
  getOnKeywordsChangeHandler,
  getOnKeywordsModeChangeHandler,
  getOnSubmitClickHandler,
} from './handlers'

type TProps = {
  values: TBrowseQuestionsFormValues
  isSubmitting: boolean
  setFieldValue: (field: string, value: unknown, shouldValidate?: boolean) => void
  setFieldError: (field: string, message: string) => void
  setActivePage: (pageNo: number) => void
}

const BrowseQuestionsFormOptions = ({ values, isSubmitting, setFieldValue, setFieldError, setActivePage }: TProps) => {
  //
  const { sortOptions } = BROWSE_QUESTIONS_FORM_CONFIG.find(c => c.filter === values.filter)
  const disabled = sortOptions.length === 1 || isSubmitting

  return (
    <>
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
                onChange={getOnSortByChangeHandler(disabled, setFieldValue, setActivePage)}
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
            onClick={getOnKeywordsClearClickHandler(isSubmitting, values.keywords, setFieldValue, setActivePage)}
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
              onChange={getOnKeywordsModeChangeHandler(isSubmitting, values.keywords, setFieldValue, setActivePage)}
            />
          )
        })}
      </Form.Group>
      <Divider section />
      <Button id="hiddenSearchQuestionsButton" type="submit" style={{ display: 'none' }} />
      <Button
        type="submit"
        floated="right"
        color="blue"
        // disabled={isSubmitting}
        loading={isSubmitting}
        onClick={getOnSubmitClickHandler(setActivePage)}
      >
        {dict.browseQuestionsPage.buttons.search}
      </Button>
    </>
  )
}

export default BrowseQuestionsFormOptions
