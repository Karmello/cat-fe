import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Section, DataGrid, Divider } from '@karmello/ui-bb'

import { useGetTopUsers } from 'client/api'

import { BestSelect, SelectOption } from './BestSelect'
import { BestRow, UserStat } from './BestRow'
import { FILTER_METHODS, SORT_METHODS } from './helpers'

export const BestOfTheBestPage = () => {
  const { t } = useTranslation('cat')

  const GET_SECONDARY_TEXT_METHODS = useMemo(
    () => ({
      [SelectOption.MOST_CORRECT_ANSWERS]: (item: UserStat) =>
        t('bestOfTheBestPage.correctAnswers', { count: item.answeredCorrectCount }),
      [SelectOption.TOP_CORRECTNESS]: (item: UserStat) =>
        t('bestOfTheBestPage.correctness', {
          percentage: `${((item.answeredCorrectCount / item.answeredCount || 0) * 100).toLocaleString('en', { minimumFractionDigits: 0, maximumFractionDigits: 1 })}%`,
        }),
      [SelectOption.MOST_ANSWERS]: (item: UserStat, questionsCount: number) =>
        t('bestOfTheBestPage.allAnswers', {
          count: item.answeredCount,
          percentage: `${((item.answeredCount / questionsCount || 0) * 100).toLocaleString('en', { minimumFractionDigits: 0, maximumFractionDigits: 1 })}%`,
        }),
    }),
    []
  )

  const [selectValue, setSelectValue] = useState<SelectOption>(
    SelectOption.MOST_CORRECT_ANSWERS
  )

  const onSelectChange = useCallback((value: string) => {
    setSelectValue(value as SelectOption)
  }, [])

  const { data, isLoading, isFetching } = useGetTopUsers('BEST')

  const finalData =
    data?.data.filter(FILTER_METHODS[selectValue]).sort(SORT_METHODS[selectValue]) || []

  return (
    <Section
      title={t('bestOfTheBestPage.pageHeaderText')}
      iconName="winner"
      style={{ maxWidth: '500px', margin: '0 auto' }}
    >
      <BestSelect
        value={selectValue}
        onChange={onSelectChange}
        disabled={!data?.data.length || isLoading || isFetching}
      />
      <Divider size="s" />
      <DataGrid<(typeof finalData)[number]>
        type="list"
        data={finalData}
        dataKey={selectValue}
        Item={({ index, ...item }) => {
          return (
            <BestRow
              {...item}
              secondaryText={GET_SECONDARY_TEXT_METHODS[selectValue](
                item,
                data?.questionsCount
              )}
            />
          )
        }}
        loading={isLoading || isFetching}
        flexContainerProps={{ vGapSize: 'xxl_micro' }}
      />
    </Section>
  )
}
