import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'

import {
  AppButton,
  AppDivider,
  AppGridLayout,
  AppGroup,
  AppImage,
  AppParagraph,
} from 'client/ui-building-blocks'

import { Filter, ApiUrlPath, READ_TOP_QUESTIONS_MAX } from 'cat-shared/utils'
import { QuestionsList } from 'client/components'
import { displaySnackBar, getAssetUrl } from 'client/services'
import { useGetStats, useGetTopQuestions } from 'client/api'
import { useModalDialogContext, useAppContext, usePage } from 'client/hooks'

import Stats from './Stats/stats'
import UsersList from './UsersList/users-list'

import styles from './home-page.module.scss'

const API_PATH = process.env.API_PATH

const HomePage = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()

  const { setBrowseQuestionsPageState, authUser } = useAppContext()
  const { showQuestionModal } = useModalDialogContext()
  const { navigateTo } = usePage()

  const stats = useGetStats()

  const topQuestions = useGetTopQuestions({
    showQuestionModal,
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    if (showQuestionModal) {
      queryClient.cancelQueries([API_PATH + ApiUrlPath.GetQuestions, Filter.Top])
    }
  }, [showQuestionModal, queryClient])

  return useMemo(() => {
    const onLatestSurveysClick = () => {
      setBrowseQuestionsPageState(state => ({
        ...state,
        tabKey: authUser ? Filter.NotAnswered : Filter.All,
        user: authUser || null,
        pageNo: 1,
      }))
      navigateTo({ path: '/browse' })
    }

    const onCreateNewQuestionClick = () => {
      navigateTo({ path: '/create' })
    }

    return (
      <>
        <div className={styles.topSection}>
          <div>
            <AppImage
              src={getAssetUrl('cat-bot-small.jpg')}
              width="250px"
              height="250px"
              rounded
              alt="logo"
            />
          </div>
          <div>
            <AppGridLayout justifyContent="space-around" alignItems="center">
              <AppParagraph text="Can Answer That ?" size="xxlarge" isHeader />
              <AppGroup position="center" fullWidth="mobile">
                <AppButton
                  variant="success"
                  text={t('homePage.latestSurveys.button')}
                  onClick={onLatestSurveysClick}
                  iconName="waiting"
                />
                <AppButton
                  variant="success"
                  text={t('homePage.createNewQuestion.button')}
                  onClick={onCreateNewQuestionClick}
                  iconName="write"
                />
              </AppGroup>
            </AppGridLayout>
            <AppDivider size="small" />
            <Stats stats={stats.data} />
          </div>
        </div>
        <AppDivider size="large" />
        <UsersList />
        <AppDivider />
        <QuestionsList
          questionsData={topQuestions.data}
          title={t('homePage.topQuestions.header')}
          isLoading={topQuestions.isLoading}
          isFetching={topQuestions.isFetching}
          pageSize={READ_TOP_QUESTIONS_MAX}
        />
      </>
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
