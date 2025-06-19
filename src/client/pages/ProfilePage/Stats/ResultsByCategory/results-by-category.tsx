import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Section, ProgressBar, Labels, Divider, DataGrid } from '@karmello/ui-bb'

import { useGetQuestionCategories } from 'client/api'
import { TGetUserData } from 'client/api/useGetUser/useGetUser'

import { ResultsTypeSelect } from '../ResultsTypeSelect'

type Props = {
  getUserData: TGetUserData
}

export const ResultsByCategory = ({ getUserData }: Props) => {
  const { t, i18n } = useTranslation('cat')

  const [resultsType, setResultsType] = useState<'top' | 'popular'>('popular')

  const { data: questionCategories } = useGetQuestionCategories({})

  const onResultsTypeChange = useCallback((value: string) => {
    setResultsType(value as never)
  }, [])

  const QUESTION_CATEGORIES = useMemo(() => {
    if (!questionCategories) {
      return null
    }
    const obj = {}
    questionCategories[i18n.language.toLowerCase()].forEach(c => {
      obj[c.key] = c
    })
    return obj
  }, [questionCategories])

  const sortAnswerStatsByTop = (a, b) =>
    b.correctCount / b.count - a.correctCount / a.count ||
    b.count - a.count ||
    QUESTION_CATEGORIES[a.category].text.localeCompare(
      QUESTION_CATEGORIES[b.category].text
    )

  const sortAnswerStatsByPopular = (a, b) =>
    b.count - a.count ||
    b.correctCount - a.correctCount ||
    QUESTION_CATEGORIES[a.category].text.localeCompare(
      QUESTION_CATEGORIES[b.category].text
    )

  const Row = (
    {
      category,
      count,
      correctCount,
    }: { category: string; count: number; correctCount: number },
    i: number
  ) => (
    <Labels label={`${QUESTION_CATEGORIES[category].text} (${correctCount}/${count})`}>
      <ProgressBar
        key={i}
        total={count}
        value={correctCount}
        progress="percent"
        indicating={false}
      />
    </Labels>
  )

  if (!getUserData) {
    return null
  }

  const { answersStats } = getUserData.data.count

  if (QUESTION_CATEGORIES && answersStats.length > 0) {
    const gridData = answersStats.sort(
      resultsType === 'top' ? sortAnswerStatsByTop : sortAnswerStatsByPopular
    )

    return (
      <Section
        title={t('profilePage.results.title')}
        iconName="chart line"
        scrollIntoView
      >
        <ResultsTypeSelect value={resultsType} onChange={onResultsTypeChange} />
        <Divider size="m" />
        <DataGrid<(typeof gridData)[number]>
          type="list"
          data={gridData}
          Item={itemData => <Row {...itemData} />}
          flexContainerProps={{ vGapSize: 'xs' }}
        />
      </Section>
    )
  }

  return null
}
