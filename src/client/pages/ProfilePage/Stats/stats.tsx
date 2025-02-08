import { useTranslation } from 'react-i18next'

import {
  AppHeader,
  AppParagraph,
  AppFlexContainer,
  AppFlexItem,
  AppDivider,
} from 'client/ui-building-blocks'

import { formatNumber } from 'client/helpers'
import { type TGetUserData } from 'client/api/useGetUser/useGetUser'

const Stat = ({
  count,
  value,
  dictPath,
}: {
  count: number
  value: string
  dictPath: string
}) => {
  const { t } = useTranslation()

  return (
    <div>
      <AppHeader text={value} size="xxlarge" centered />
      <AppParagraph text={t(dictPath, { count })} centered />
    </div>
  )
}

const Stats = ({ data }: TGetUserData) => {
  const items = [
    {
      count: data?.count.answers,
      dictPath: 'profilePage.stats.answer',
      formatValue: (count: number) => formatNumber(count),
    },
    {
      count: data?.count.answers,
      dictPath: 'profilePage.stats.allAnswer',
      formatValue: (count: number) =>
        `${((count / data.count.questionsTotal) * 100).toLocaleString('en', { minimumFractionDigits: 0, maximumFractionDigits: 1 })}%`,
    },
    {
      count: data?.count.correctAnswers,
      dictPath: 'profilePage.stats.correctAnswers',
      formatValue: (count: number) => formatNumber(count),
    },
    {
      count: data?.count.correctAnswers,
      dictPath: 'profilePage.stats.correctness',
      formatValue: (count: number) =>
        `${((count / data.count.answers || 0) * 100).toLocaleString('en', { minimumFractionDigits: 0, maximumFractionDigits: 1 })}%`,
    },
    {
      count: data?.count.questions,
      dictPath: 'profilePage.stats.question',
      formatValue: (count: number) => formatNumber(count),
    },
  ]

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
    </>
  )
}

Stats.defaultProps = {
  data: {
    count: {
      questions: 0,
      answers: 0,
      correctAnswers: 0,
      questionsTotal: 0,
    },
  },
}

export default Stats
