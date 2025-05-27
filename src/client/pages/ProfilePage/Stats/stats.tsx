import { useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Stats as UIBBStats,
  Button,
  FlexContainer,
  Divider,
  FlexItem,
} from '@karmello/ui-bb'

import { Filter } from 'cat-shared/utils'
import { getAccountStatus, isAccountFull } from 'client/services'
import { useAppContext, usePageStateContext, usePage } from 'client/hooks'
import { type TGetUserData } from 'client/api/useGetUser/useGetUser'

import ResultsByCategory from './ResultsByCategory/results-by-category'

type Props = {
  data: TGetUserData
  isProfileUserAuthUser: boolean
}

const Stats = ({ data, isProfileUserAuthUser }: Props) => {
  const { t } = useTranslation('cat')

  const { authUser } = useAppContext()
  const { setBrowseQuestionsPageState } = usePageStateContext()
  const { navigateTo } = usePage()

  const {
    questionsTotal = 0,
    questionsByUser = 0,
    answersStats = [],
  } = data?.data?.count || {}

  const accountStatus = getAccountStatus(authUser)

  const onUserQuestionsClick = useCallback(() => {
    setBrowseQuestionsPageState(() => ({
      filter: Filter.Created,
      category: 'any',
      search: '',
      pageNo: 1,
    }))
    navigateTo({ path: '/browse' })
  }, [])

  const STATS_DATA = useMemo(() => {
    const allAnswersCount = answersStats
      .map(stat => stat.count)
      .reduce((prevCount, currentCount) => {
        return prevCount + currentCount
      }, 0)

    const correctAnswersCount = answersStats
      .map(stat => stat.correctCount)
      .reduce((prevCount, currentCount) => {
        return prevCount + currentCount
      }, 0)

    const data = [
      {
        value: allAnswersCount.toString(),
        label: t('profilePage.stats.answer', { count: allAnswersCount }),
        asPercentage: false,
      },
    ]
    if (allAnswersCount > 0) {
      data.push({
        value: correctAnswersCount.toString(),
        label: t('profilePage.stats.correctAnswers', { count: correctAnswersCount }),
        asPercentage: false,
      })
      data.push({
        value: (correctAnswersCount / allAnswersCount).toString(),
        label: t('profilePage.stats.correctness'),
        asPercentage: true,
      })
      data.push({
        value: (allAnswersCount / questionsTotal).toString(),
        label: t('profilePage.stats.allAnswer'),
        asPercentage: true,
      })
    }
    if (questionsByUser > 0) {
      data.push({
        value: questionsByUser.toString(),
        label: t('profilePage.stats.question', { count: questionsByUser }),
        asPercentage: false,
      })
    }
    return data
  }, [data])

  const displayGoToQuestionsButton =
    questionsByUser && isProfileUserAuthUser && isAccountFull(accountStatus)

  return (
    <FlexContainer style={{ flexDirection: 'column' }}>
      <FlexItem>
        <UIBBStats data={STATS_DATA} />
      </FlexItem>
      {displayGoToQuestionsButton ? (
        <FlexItem style={{ textAlign: 'center' }}>
          <Divider hidden size="s" />
          <Button size="s" color="success" onClick={onUserQuestionsClick}>
            {t('profilePage.buttons.goToQuestions')}
          </Button>
          <Divider hidden size="s" />
        </FlexItem>
      ) : null}
      {/* <ResultsByCategory getUserData={data} /> */}
    </FlexContainer>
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
