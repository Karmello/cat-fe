import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Form, Divider, Header, Label, Icon } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { Filter, QUESTION_KEYWORDS_MAX_LENGTH } from 'atw-shared/utils'
import { setFormState } from 'client/store/actions'
import { useStoreData, useBrowseQuestionsContext } from 'client/hooks'
import { BrowseQuestionsFormValues, FormName } from 'client/utils'
import { checkMaxLength } from 'client/validation'

import { FORM_CONFIG, SORT_OPTIONS } from './constants'

type Props = {
  formikProps: FormikProps<BrowseQuestionsFormValues>
  isLoading: boolean
}

const Options = ({ formikProps, isLoading = false }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { form } = useStoreData()
  const { setActivePage } = useBrowseQuestionsContext()

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]

  const { values, setFieldValue, setFieldError, setValues, dirty } = formikProps
  const { sortOptions } = FORM_CONFIG.find(c => c.filter === values.filter)

  console.log(values)

  const onUserFilterClear = () => {
    const formState = {
      ...browseQuestionsForm,
      userFilter: null,
    }
    setActivePage(1)
    setValues(formState)
    dispatch(setFormState(FormName.BrowseQuestionsForm, formState))
  }

  return (
    <>
      {values.userFilter && (
        <div style={{ textAlign: 'right' }}>
          <Label size="large">
            {values.userFilter.username}
            <Icon name="delete" onClick={onUserFilterClear} />
          </Label>
          <Divider hidden />
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
          <Form.Input
            name="keywords"
            label={t('browseQuestionsPage.fields.keywords.label')}
            placeholder={t('browseQuestionsPage.fields.keywords.placeholder')}
            value={values.keywords}
            onChange={(e, { value }) => {
              const err = checkMaxLength(QUESTION_KEYWORDS_MAX_LENGTH)(value)
              setFieldError('keywords', err || undefined)
              setFieldValue('keywords', value)
            }}
            autoComplete="off"
            maxLength={QUESTION_KEYWORDS_MAX_LENGTH}
            style={{ marginTop: 10 }}
          />
        </div>
        <div style={{ marginLeft: '10px' }}>
          <Button
            basic
            onClick={e => {
              setFieldValue('keywords', '')
              e.preventDefault()
            }}
            style={{ height: '38px' }}
          >
            {t('browseQuestionsPage.buttons.clear')}
          </Button>
        </div>
      </div>
      <Divider hidden />
      <Header
        as="label"
        content={t('browseQuestionsPage.fields.mustInclude.label')}
        style={{ fontSize: '13px', fontWeight: 'bold' }}
      />
      <Form.Group inline style={{ marginTop: 10 }}>
        {[
          t('browseQuestionsPage.fields.mustInclude.options.all'),
          t('browseQuestionsPage.fields.mustInclude.options.any'),
        ].map((label, i) => {
          const radioValues = [Filter.All, Filter.Any]
          return (
            <Form.Radio
              key={i}
              name="keywordsMode"
              label={label}
              value={radioValues[Number(i)]}
              checked={values.keywordsMode === radioValues[Number(i)]}
              disabled={!values.keywords}
              onChange={(e, { value }) => {
                setFieldValue('keywordsMode', value)
              }}
            />
          )
        })}
      </Form.Group>
      {sortOptions.length > 1 && (
        <>
          <Divider section />
          <Header
            as="label"
            content={t('browseQuestionsPage.fields.sort.label')}
            style={{ fontSize: '13px', fontWeight: 'bold' }}
          />
          <Form.Group inline style={{ marginTop: 10 }}>
            {sortOptions.map((value, i) => (
              <Form.Radio
                key={i}
                name="sortBy"
                label={SORT_OPTIONS[value].label}
                value={SORT_OPTIONS[value].value}
                checked={values.sortBy === SORT_OPTIONS[value].value}
                onChange={(e, { value }) => {
                  setFieldValue('sortBy', value)
                }}
              />
            ))}
          </Form.Group>
        </>
      )}
      <Divider section />
      <Button
        floated="right"
        color="blue"
        loading={isLoading}
        labelPosition="right"
        icon={!dirty ? 'checkmark' : 'hand point left outline'}
        content={t('browseQuestionsPage.buttons.search')}
      />
    </>
  )
}

export default Options
