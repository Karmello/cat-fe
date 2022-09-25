import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Divider, Label, Icon, Form } from 'semantic-ui-react'
// import { DevTool } from '@hookform/devtools'

import { QUESTION_SEARCH_MAX_LENGTH } from 'atw-shared/utils'
import { PageKey, State } from 'client/utils'
import { setPageState } from 'client/store/actions'
import { UseFormReturn } from 'react-hook-form'

type Props = {
  form: UseFormReturn<{ search: string }>
  isLoading: boolean
  onSubmitClick: (data: { search: string }) => void
}

const SearchForm = ({ isLoading = false, form, onSubmitClick }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const apiUser = useSelector((state: State) => state.api.user)
  const user = useSelector((state: State) => state.page.BROWSE_QUESTIONS_PAGE.user)

  const {
    register,
    handleSubmit,
    formState: { isDirty },
  } = form

  const onClearClick = () => {
    form.setValue('search', '', { shouldDirty: true })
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
  }, [register, t])

  return (
    <>
      {user && user.id !== apiUser._id && (
        <div style={{ textAlign: 'right' }}>
          <Label size="large">
            {user.username}
            <Icon name="delete" onClick={onUserFilterClear} />
          </Label>
          <Divider hidden />
        </div>
      )}
      <Form
        onSubmit={handleSubmit(data => {
          onSubmitClick(data)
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
        {/* <DevTool control={control} placement="top-left" /> */}
      </Form>
    </>
  )
}

export default SearchForm
