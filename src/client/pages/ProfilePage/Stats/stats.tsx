import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  AppFlexContainer,
  AppFlexItem,
  AppDivider,
  AppParagraph,
  AppSegment,
  AppButton,
} from 'client/ui-building-blocks'

import { useGetQuestionCategories } from 'client/api'
import { formatNumber } from 'client/helpers'
import { getAccountStatus, isAccountFull } from 'client/services'
import { useAppContext, usePageStateContext, usePage } from 'client/hooks'
import { type TGetUserData } from 'client/api/useGetUser/useGetUser'

import Stat from './Stat/stat'
import CategoryStatRow from './CategoryStatRow/category-stat-row'
import { Filter } from 'cat-shared/utils'

type Props = {
  data: TGetUserData
  isProfileUserAuthUser: boolean
}

const Stats = ({ data, isProfileUserAuthUser }: Props) => {
  const { t, i18n } = useTranslation()

  const { authUser } = useAppContext()
  const { setBrowseQuestionsPageState } = usePageStateContext()
  const { navigateTo } = usePage()

  const { data: questionCategories } = useGetQuestionCategories({})

  const accountStatus = getAccountStatus(authUser)

  const onUserQuestionsClick = () => {
    setBrowseQuestionsPageState(() => ({
      filter: Filter.Created,
      category: 'any',
      search: '',
      pageNo: 1,
    }))
    navigateTo({ path: '/browse' })
  }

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

  const allAnswersCount = data?.data.count.answersStats
    .map(stat => stat.count)
    .reduce((prevCount, currentCount) => {
      return prevCount + currentCount
    }, 0)

  const correctAnswersCount = data?.data.count.answersStats
    .map(stat => stat.correctCount)
    .reduce((prevCount, currentCount) => {
      return prevCount + currentCount
    }, 0)

  const maxAnswersPerCategoryCount = Math.max(
    ...(data?.data.count.answersStats.map(stat => stat.count) || [])
  )

  const items = [
    {
      count: allAnswersCount,
      dictPath: 'profilePage.stats.answer',
      formatValue: (count: number) => formatNumber(count),
    },
  ]

  if (allAnswersCount > 0) {
    items.push(
      ...[
        {
          count: correctAnswersCount,
          dictPath: 'profilePage.stats.correctAnswers',
          formatValue: (count: number) => formatNumber(count),
        },
        {
          count: correctAnswersCount,
          dictPath: 'profilePage.stats.correctness',
          formatValue: (count: number) =>
            `${((count / allAnswersCount || 0) * 100).toLocaleString('en', { minimumFractionDigits: 0, maximumFractionDigits: 1 })}%`,
        },
        {
          count: allAnswersCount,
          dictPath: 'profilePage.stats.allAnswer',
          formatValue: (count: number) =>
            `${((count / data.data.count.questionsTotal) * 100).toLocaleString('en', { minimumFractionDigits: 0, maximumFractionDigits: 1 })}%`,
        },
      ]
    )
  }

  if (data?.data.count.questionsByUser > 0) {
    items.push({
      count: data?.data.count.questionsByUser,
      dictPath: 'profilePage.stats.question',
      formatValue: (count: number) => formatNumber(count),
    })
  }

  const displayGoToQuestionsButton = isProfileUserAuthUser && isAccountFull(accountStatus)

  const sortAnswerStats = (a, b) =>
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
    <>
      <AppFlexItem>
        <AppParagraph
          size="small"
          text={`${QUESTION_CATEGORIES[category].text} (${count} in total, ${correctCount} correct)`}
        />
      </AppFlexItem>
      <AppFlexItem key={i} width={`calc(100% * (${count / maxAnswersPerCategoryCount}))`}>
        <CategoryStatRow count={count} correctCount={correctCount} />
        <AppDivider size="xsmall" />
      </AppFlexItem>
    </>
  )

  return (
    <>
      <AppDivider border size="large" />
      <AppFlexContainer justifyContent="center" columnGap="50px" rowGap="25px">
        {items.map(({ count, dictPath, formatValue }, i) => (
          <AppFlexItem key={i}>
            <Stat count={count} value={formatValue(count)} dictPath={dictPath} />
          </AppFlexItem>
        ))}
      </AppFlexContainer>
      {displayGoToQuestionsButton ? (
        <>
          <AppDivider size="medium" />
          <AppButton
            variant="success"
            text={t('profilePage.buttons.goToQuestions')}
            onClick={onUserQuestionsClick}
            position="center"
          />
        </>
      ) : null}
      {data.data.count.answersStats.length > 0 ? (
        <>
          <AppDivider size="large" />
          <AppSegment headerProps={{ text: 'Results by categories' }}>
            <AppFlexContainer flexFlow="column" rowGap="7px">
              {QUESTION_CATEGORIES
                ? data.data.count.answersStats.sort(sortAnswerStats).map(Row)
                : null}
            </AppFlexContainer>
          </AppSegment>
        </>
      ) : null}
    </>
  )
}

Stats.defaultProps = {
  data: {
    count: {
      questionsTotal: 0,
      questionsByUser: 0,
      answersStats: [],
    },
  },
}

export default Stats
