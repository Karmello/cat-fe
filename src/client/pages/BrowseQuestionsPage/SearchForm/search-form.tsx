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
  singleStatusOption: boolean
  onPageChange: (pageNo: number) => void
  onSubmitClick: (data: BrowseQuestionsFormValues) => void
}

const SearchForm = ({
  activePage,
  totalPages,
  isLoading = false,
  singleStatusOption = false,
  onPageChange,
  onSubmitClick,
}: Props) => {
  const { t, i18n } = useTranslation()

  const { setBrowseQuestionsPageState } = useAppContext()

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
    setBrowseQuestionsPageState(state => ({ ...state, search: '' }))
  }

  const onResetClick = () => {
    setValue('filter', singleStatusOption ? Filter.All : Filter.NotAnswered, {
      shouldDirty: true,
    })
    setValue('category', 'any', { shouldDirty: true })
    setValue('search', '', { shouldDirty: true })
    setBrowseQuestionsPageState(state => ({
      ...state,
      filter: Filter.NotAnswered,
      category: 'any',
      search: '',
    }))
  }

  const updatePageStateOnChange = (fieldName: string, fieldValue: string) => {
    setBrowseQuestionsPageState(state => ({
      ...state,
      [fieldName]: fieldValue,
    }))
  }

  const FILTER_OPTIONS = useMemo(() => {
    const labels = t('browseQuestionsPage.fields.filter.options', { returnObjects: true })
    if (singleStatusOption) {
      return [{ value: Filter.All, text: labels[Filter.All] }]
    }
    return [
      { value: Filter.NotAnswered, text: labels[Filter.NotAnswered] },
      { value: Filter.Answered, text: labels[Filter.Answered] },
      { value: Filter.Created, text: labels[Filter.Created] },
      { value: Filter.Followed, text: labels[Filter.Followed] },
    ]
  }, [singleStatusOption, t])

  const CATEGORY_OPTIONS = useMemo(() => {
    return categories
      ? [
          { key: 'any', value: 'any', text: 'Any' },
          ...categories[i18n.language.toLowerCase()],
        ]
      : []
  }, [categories, i18n.language])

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
      <AppGroup fullWidth alignment="verticalMobile" gapSize="small">
        <AppGroup alignment="verticalMobile" gapSize="small">
          <Controller
            control={control}
            name="filter"
            render={({ field: { value, onChange } }) => {
              return (
                <AppFormSelect
                  label={t('browseQuestionsPage.fields.filter.label')}
                  value={value}
                  options={FILTER_OPTIONS}
                  onChange={e => {
                    updatePageStateOnChange('filter', e.target.value as string)
                    onChange(e)
                  }}
                  disabled={isLoading || FILTER_OPTIONS.length === 1}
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
                  onChange={e => {
                    updatePageStateOnChange('category', e.target.value as string)
                    onChange(e)
                  }}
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
                onChange={e => {
                  updatePageStateOnChange('search', e.target.value as string)
                  onChange(e)
                }}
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
      <AppGroup fullWidth="mobile" alignment="verticalMobile" gapSize="small">
        <AppFormSelect
          options={Array.from({ length: totalPages }).map((value, index) => ({
            value: String(index + 1),
            text: t('common.list.pagination.pageNo', { pageNo: index + 1 }),
          }))}
          value={String(activePage)}
          onChange={e => onPageChange(Number(e.target.value))}
          disabled={isLoading || totalPages === 1}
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
