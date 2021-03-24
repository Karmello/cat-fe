import React from 'react'
import { Button, Form, Divider, Header } from 'semantic-ui-react'
import getValues from 'lodash/values'

import { Filter, SortBy } from 'shared/utils/index'
import dict from 'dictionary/index'

import {
  getOnSortByChangeHandler,
  getOnKeywordsClearClickHandler,
  getOnKeywordsChangeHandler,
  getOnKeywordsModeChangeHandler,
  getOnSubmitClickHandler,
} from './handlers'

const BrowseQuestionsFormOptions = ({
  values,
  isSubmitting,
  setFieldValue,
  setFieldError,
  setActivePage,
}) => (
  <>
    <Form.Group inline>
      <Header
        as="label"
        disabled={isSubmitting}
        content={dict.browseQuestionsPage.fields.sort.label}
      />
      {[
        dict.browseQuestionsPage.fields.sort.dateCreated,
        dict.browseQuestionsPage.fields.sort.mostPopular,
      ].map((label, i) => {
        const sortValues = getValues(SortBy)
        return (
          <Form.Radio
            key={i}
            name="sortBy"
            label={label}
            value={sortValues[Number(i)]}
            checked={values.sortBy === sortValues[Number(i)]}
            onChange={getOnSortByChangeHandler(setFieldValue, setActivePage)}
            disabled={isSubmitting}
          />
        )
      })}
    </Form.Group>
    <Divider section />
    <div style={{ display: 'flex', alignItems: 'flex-end', marginBottom: '15px' }}>
      <div style={{ flex: 1 }}>
        <Form.Input
          name="keywords"
          label={dict.browseQuestionsPage.fields.keywords}
          value={values.keywords}
          onChange={getOnKeywordsChangeHandler(setFieldValue, setFieldError)}
          disabled={isSubmitting}
          autoComplete="new-password"
        />
      </div>
      <div style={{ marginLeft: '10px' }}>
        <Button
          type="button"
          basic
          disabled={isSubmitting || !values.keywords}
          onClick={getOnKeywordsClearClickHandler(setFieldValue, setActivePage)}
          style={{ height: '38px' }}
        >
          {dict.browseQuestionsPage.buttons.clear}
        </Button>
      </div>
    </div>
    <Form.Group inline>
      <Header
        as="label"
        disabled={!values.keywords || isSubmitting}
        content={dict.browseQuestionsPage.fields.mustInclude.label}
      />
      {[
        dict.browseQuestionsPage.fields.mustInclude.options.all,
        dict.browseQuestionsPage.fields.mustInclude.options.any,
      ].map((label, i) => {
        const radioValues = getValues([Filter.All, Filter.Any])
        return (
          <Form.Radio
            key={i}
            name="keywordsMode"
            label={label}
            value={radioValues[Number(i)]}
            checked={values.keywordsMode === radioValues[Number(i)]}
            onChange={getOnKeywordsModeChangeHandler(setFieldValue, setActivePage)}
            disabled={!values.keywords || isSubmitting}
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
      disabled={isSubmitting}
      onClick={getOnSubmitClickHandler(setActivePage)}
    >
      {dict.browseQuestionsPage.buttons.search}
    </Button>
  </>
)

export default BrowseQuestionsFormOptions
