import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Divider, Label, Icon, Form } from 'semantic-ui-react'
import { DevTool } from '@hookform/devtools'

import { QUESTION_SEARCH_MAX_LENGTH } from 'atw-shared/utils'
import { PageKey } from 'client/utils'
import { setPageState } from 'client/store/actions'
import { useStoreData } from 'client/hooks'
import { UseFormReturn } from 'react-hook-form'

type Props = {
  form: UseFormReturn<{ search: string }>
  isLoading: boolean
  onSubmit: () => void
}

const SearchForm = ({ isLoading = false, form, onSubmit }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { page } = useStoreData()

  const {
    control,
    register,
    handleSubmit,
    formState: { isDirty },
  } = form

  const onClearClick = () => {
    // reset({ search: '' }, { keepDirtyValues: true })
  }

  const onUserFilterClear = () => {
    dispatch(setPageState(PageKey.BrowseQuestionsPage, { user: null, pageNo: 1 }))
  }

  const searchInput = useCallback(() => {
    return (
      <input
        {...register('search')}
        placeholder={t('browseQuestionsPage.fields.search.placeholder')}
        maxLength={QUESTION_SEARCH_MAX_LENGTH}
      />
    )
  }, [])

  return (
    <>
      {page.BROWSE_QUESTIONS_PAGE.user && (
        <div style={{ textAlign: 'right' }}>
          <Label size="large">
            {page.BROWSE_QUESTIONS_PAGE.user.username}
            <Icon name="delete" onClick={onUserFilterClear} />
          </Label>
          <Divider hidden />
        </div>
      )}
      <Form
        onSubmit={handleSubmit(() => {
          // if (!questions.data?.data?.length) {
          //   setActivePage(1)
          // }
          onSubmit()
        })}
      >
        <Form.Input
          control={searchInput}
          label={t('browseQuestionsPage.fields.search.label')}
        />
        <Divider hidden />
        <div style={{ textAlign: 'right' }}>
          <Button.Group>
            <Button type="reset" onClick={onClearClick}>
              {t('browseQuestionsPage.buttons.clear')}
            </Button>
            <Button
              color="blue"
              loading={isLoading}
              labelPosition="right"
              icon={!isDirty ? 'checkmark' : 'hand point left outline'}
              content={t('browseQuestionsPage.buttons.search')}
            />
          </Button.Group>
        </div>
        <DevTool control={control} placement="top-left" />
      </Form>
    </>
  )
}

export default SearchForm
