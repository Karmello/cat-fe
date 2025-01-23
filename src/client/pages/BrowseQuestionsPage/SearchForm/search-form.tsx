import { useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Filter, QUESTION_SEARCH_MAX_LENGTH } from 'cat-shared/utils'
import { BrowseQuestionsFormValues } from 'client/utils'
import { useGetQuestionCategories } from 'client/api'
import { useAppContext } from 'client/hooks'

import {
  AppButton,
  AppGroup,
  AppFormInput,
  AppForm,
  AppFormSelect,
  AppDivider,
} from 'client/ui-building-blocks'

type Props = {
  activePage: number
  totalPages: number
  isLoading: boolean
  onPageChange: (pageNo: number) => void
  onSubmitClick: (data: BrowseQuestionsFormValues) => void
}

const SearchForm = ({
  activePage,
  totalPages,
  isLoading = false,
  onPageChange,
  onSubmitClick,
}: Props) => {
  const { t, i18n } = useTranslation()

  const { setBrowseQuestionsPageState, browseQuestionsPageState, authUser } =
    useAppContext()

  const { user } = browseQuestionsPageState

  const {
    control,
    handleSubmit,
    formState: { isDirty },
    setValue,
    setError,
  } = useFormContext<BrowseQuestionsFormValues>()

  const { isFetching: isFetchingCategories, data: categories } = useGetQuestionCategories(
    {
      onError: err => {
        if (err?.msg) {
          setError('category', {
            message: t(`apiMsgs.${err.msg.code}`),
          })
        }
      },
    }
  )

  const onSearchClearClick = () => {
    setValue('search', '', { shouldDirty: true })
  }

  const onResetClick = () => {
    setValue('filter', Filter.NotAnswered, { shouldDirty: true })
    setValue('category', 'any', { shouldDirty: true })
    setValue('search', '', { shouldDirty: true })
  }

  const onUserFilterClear = () => {
    if (isLoading) return
    setBrowseQuestionsPageState(state => ({ ...state, user: null, pageNo: 1 }))
  }

  const FILTER_OPTIONS = useMemo(() => {
    const labels = t('browseQuestionsPage.fields.filter.options', { returnObjects: true })
    return [
      { value: Filter.NotAnswered, text: labels[Filter.NotAnswered] },
      { value: Filter.Answered, text: labels[Filter.Answered] },
      { value: Filter.Created, text: labels[Filter.Created] },
      { value: Filter.Followed, text: labels[Filter.Followed] },
    ]
  }, [])

  const CATEGORY_OPTIONS = useMemo(() => {
    return categories
      ? [
          { key: 'any', value: 'any', text: 'Any' },
          ...categories[i18n.language.toLowerCase()],
        ]
      : []
  }, [categories])

  return (
    <AppForm
      onSubmit={handleSubmit(data => {
        return new Promise(resolve => {
          if (!isLoading) {
            onSubmitClick(data)
          } else {
            resolve(true)
          }
        })
      })}
    >
      {/* {user && user._id.toString() !== authUser._id.toString() && (
        <>
          <AppChip
            variant="outlined"
            text={t('browseQuestionsPage.buttons.createdBy', {
              username: user.username,
            })}
            iconName="CLOSE"
            onIconClick={onUserFilterClear}
            centered
          />
          <AppDivider />
        </>
      )} */}
      <AppGroup fullWidth alignment="verticalMobile">
        <AppGroup alignment="verticalMobile">
          <Controller
            control={control}
            name="filter"
            render={({ field: { value, onChange } }) => {
              return (
                <AppFormSelect
                  label={t('browseQuestionsPage.fields.filter.label')}
                  value={value}
                  options={FILTER_OPTIONS}
                  onChange={onChange}
                  disabled={isLoading}
                />
              )
            }}
          />
          <Controller
            control={control}
            name="category"
            render={({ field: { value, onChange } }) => {
              return (
                <AppFormSelect
                  label={t('browseQuestionsPage.fields.category.label')}
                  value={value}
                  options={CATEGORY_OPTIONS}
                  disabled={isLoading || isFetchingCategories}
                  onChange={onChange}
                />
              )
            }}
          />
        </AppGroup>
        <Controller
          control={control}
          name="search"
          render={({ field: { value, onChange } }) => {
            return (
              <AppFormInput
                value={value}
                onChange={onChange}
                label={t('browseQuestionsPage.fields.search.label')}
                placeholder={t('browseQuestionsPage.fields.search.placeholder')}
                maxLength={QUESTION_SEARCH_MAX_LENGTH}
                onClearText={onSearchClearClick}
                disabled={isLoading}
              />
            )
          }}
        />
      </AppGroup>
      <AppGroup fullWidth="mobile" alignment="verticalMobile">
        <AppButton
          variant="info"
          id="search-form-submit-btn"
          text={t('common.buttons.search')}
          loading={isLoading}
        />
        <AppButton
          variant="blank"
          text={t('common.buttons.reset')}
          type="reset"
          onClick={onResetClick}
          disabled={!isDirty || isLoading}
        />
      </AppGroup>
      <AppDivider border size="xxsmall" />
      <AppGroup fullWidth="mobile" alignment="verticalMobile">
        <AppFormSelect
          options={Array.from({ length: totalPages }).map((value, index) => ({
            value: String(index + 1),
            text: t('common.list.pagination.pageNo', { pageNo: index + 1 }),
          }))}
          value={String(activePage)}
          onChange={e => onPageChange(Number(e.target.value))}
          disabled={isLoading}
        />
        <AppGroup gapSize="xxsmall">
          <AppButton
            variant="success"
            size="small"
            iconName="ANGLE_DOUBLE_LEFT"
            onClick={() => onPageChange(1)}
            disabled={isLoading || activePage === 1}
          />
          <AppButton
            variant="success"
            size="small"
            iconName="CHEVRON_LEFT"
            onClick={() => onPageChange(activePage - 1)}
            disabled={isLoading || activePage === 1}
          />
          <AppButton
            variant="success"
            size="small"
            iconName="CHEVRON_RIGHT"
            onClick={() => onPageChange(activePage + 1)}
            disabled={isLoading || activePage === totalPages}
          />
          <AppButton
            variant="success"
            size="small"
            iconName="ANGLE_DOUBLE_RIGHT"
            onClick={() => onPageChange(totalPages)}
            disabled={isLoading || activePage === totalPages}
          />
        </AppGroup>
      </AppGroup>
    </AppForm>
  )
}

export default SearchForm
