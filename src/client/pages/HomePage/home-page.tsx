import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'

import {
  Button,
  Divider,
  FlexContainer,
  FlexItem,
  Heading,
  Image,
  Stats,
} from '@karmello/ui-bb'

import { Filter, ApiUrlPath, READ_TOP_QUESTIONS_MAX } from 'cat-shared/utils'
import { QuestionsList } from 'client/components'
import { displaySnackBar, getAssetUrl } from 'client/services'
import { useGetStats, useGetTopQuestions } from 'client/api'

import {
  useModalDialogContext,
  useAppContext,
  usePage,
  usePageStateContext,
} from 'client/hooks'

import UsersList from './UsersList/users-list'

const API_PATH = process.env.API_PATH

const HomePage = () => {
  const { t } = useTranslation('cat')
  const queryClient = useQueryClient()

  const { authUser } = useAppContext()
  const { setBrowseQuestionsPageState } = usePageStateContext()
  const { showQuestionModal } = useModalDialogContext()
  const { navigateTo } = usePage()

  const stats = useGetStats()

  const topQuestions = useGetTopQuestions({
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    if (showQuestionModal) {
      queryClient.cancelQueries({
        queryKey: [API_PATH + ApiUrlPath.GetQuestions, Filter.Top],
      })
    }
  }, [showQuestionModal, queryClient])

  return useMemo(() => {
    const onStartAnsweringClick = () => {
      navigateTo({ path: '/random' })
    }

    const onAboutClick = () => {
      navigateTo({ path: '/about' })
    }

    return (
      <FlexContainer
        rowGapSize="xxl"
        columnGapSize="xxl"
        style={{ justifyContent: 'center' }}
      >
        <FlexItem>
          <Image
            src={getAssetUrl('cat-bot-small.jpg')}
            width="250px"
            height="250px"
            alt="logo"
            style={{ borderRadius: '50%' }}
          />
        </FlexItem>
        <FlexItem>
          <FlexContainer style={{ flexDirection: 'column', textAlign: 'center' }}>
            <Heading size="xxl" style={{ textAlign: 'center' }}>
              {t('homePage.intro.header')}
            </Heading>
            <Divider hidden micro size="l" />
            <Heading color="info" size="l">
              {t('homePage.intro.subheader1')}
            </Heading>
            <Heading color="info" size="l">
              {t('homePage.intro.subheader2')}
            </Heading>
            <Divider hidden size="xs" />
            <FlexItem>
              <Button color="success" onClick={onStartAnsweringClick}>
                {t('homePage.startAnswering.button')}
              </Button>
            </FlexItem>
            <Divider hidden size="s" />
            <Divider size="s" />
            <Stats
              centered
              commas
              data={[
                {
                  label: t('homePage.stats.user', {
                    count: stats.data?.count.users || 0,
                  }),
                  value: stats.data?.count.users.toString(),
                },
                {
                  label: t('homePage.stats.question', {
                    count: stats.data?.count.questions || 0,
                  }),
                  value: stats.data?.count.questions.toString(),
                },
                {
                  label: t('homePage.stats.answer', {
                    count: stats.data?.count.answers || 0,
                  }),
                  value: stats.data?.count.answers.toString(),
                },
              ]}
            />
            <Divider hidden size="s" />
            <FlexItem>
              <Button size="s" color="transparent" onClick={onAboutClick}>
                {t('homePage.about.button')}
              </Button>
            </FlexItem>
          </FlexContainer>
        </FlexItem>
        {/* <UsersList />
        <QuestionsList
          questionsData={topQuestions.data}
          title={t('homePage.topQuestions.header')}
          isLoading={topQuestions.isLoading}
          isFetching={topQuestions.isFetching}
          pageSize={READ_TOP_QUESTIONS_MAX}
        /> */}
      </FlexContainer>
    )
  }, [
    stats.data,
    topQuestions.data,
    topQuestions.isLoading,
    topQuestions.isFetching,
    t,
    authUser,
    navigateTo,
    setBrowseQuestionsPageState,
  ])
}

export default HomePage
