import { useEffect, useMemo } from 'react'
import { Divider, Segment } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Filter, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { QuestionsList } from 'client/components'
import { SectionContainer, FluidMenu } from 'client/ui-building-blocks'
import { useGetQuestions } from 'client/api'
import { DEFAULT_THEME, getBrowseQuestionsFormConfig } from 'client/utils'
import { useAppContext, useModalDialogContext } from 'client/hooks'

import {
  displaySnackBar,
  getLocalLastUserConfig,
  isAccountFull,
  getAccountStatus,
} from 'client/services'

import SearchForm from './SearchForm/search-form'

import surveyBrowseImgLight from 'src/client/assets/survey-browse-light.png'
import surveyBrowseImgDark from 'src/client/assets/survey-browse-dark.png'

const surveyBrowseImg = {
  light: surveyBrowseImgLight,
  dark: surveyBrowseImgDark,
}

const BrowseQuestionsPage = () => {
  const { t } = useTranslation()

  const { setBrowseQuestionsPageState, browseQuestionsPageState, authUser } =
    useAppContext()

  const { tabKey, user, categories, search, pageNo } = browseQuestionsPageState

  const accountStatus = getAccountStatus(authUser)

  const { showQuestionModal } = useModalDialogContext()

  const form = useForm({
    mode: 'onChange',
    defaultValues: {
      categories: [],
      search: '',
    },
  })

  useEffect(() => {
    form.reset({ categories, search }, { keepDefaultValues: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { data, refetch, isLoading, isFetching } = useGetQuestions({
    params: {
      filter: tabKey,
      user,
      categories,
      search,
      pageNo,
    },
    onSuccess: data => {
      form.reset({ categories, search }, { keepDefaultValues: true })
      if (!data?.data?.length) {
        setBrowseQuestionsPageState(state => ({ ...state, pageNo: 1 }))
      }
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    if (!showQuestionModal) {
      refetch()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showQuestionModal])

  const onSubmitClick = data => {
    if (data.search !== search || data.categories.toString() !== categories.toString()) {
      setBrowseQuestionsPageState(state => ({
        ...state,
        categories: data.categories,
        search: data.search,
      }))
    } else {
      refetch()
    }
  }

  const formConfig = useMemo(() => {
    return getBrowseQuestionsFormConfig(t)
  }, [t])

  const showMenu =
    isAccountFull(accountStatus) &&
    tabKey !== Filter.All &&
    (!user || user._id.toString() === authUser._id.toString())

  const visibleMenuItems = formConfig.filter(({ label }) => label)

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <SectionContainer
        iconName="search"
        title={t('browseQuestionsPage.header')}
        defaultExpanded
        minHeight="auto"
        noBottomSpacing
      >
        <FluidMenu
          imageSrc={surveyBrowseImg[currentTheme]}
          imageHeight="90px"
          menuItems={visibleMenuItems.map(({ label, icon }) => ({
            label,
            icon,
            disabled: !showMenu,
            onClick: i => {
              if (!isFetching) {
                setBrowseQuestionsPageState(state => ({
                  ...state,
                  tabKey: visibleMenuItems[i].filter,
                  pageNo: 1,
                }))
                return true
              } else {
                return false
              }
            },
          }))}
          defaultItemIndex={visibleMenuItems.findIndex(item => item.filter === tabKey)}
        >
          <SearchForm form={form} isLoading={isFetching} onSubmitClick={onSubmitClick} />
        </FluidMenu>
      </SectionContainer>
      <Divider hidden />
      <Segment basic>
        <QuestionsList
          questionsData={data}
          title={t('browseQuestionsPage.list.total', { count: data?.count })}
          isLoading={isLoading}
          isFetching={isFetching}
          pageSize={READ_QUESTIONS_MAX}
          activePage={pageNo}
        />
        <Divider hidden section />
      </Segment>
    </>
  )
}

export default BrowseQuestionsPage
