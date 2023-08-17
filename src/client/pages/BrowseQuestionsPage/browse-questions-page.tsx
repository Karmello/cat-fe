import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Divider } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Filter } from 'atw-shared/utils'
import { SectionContainer, QuestionsList, FluidMenu } from 'client/components'
import { displaySnackBar, getLocalLastUserConfig, isAccountFull } from 'client/services'
import { useGetQuestions } from 'client/api'
import { PageKey, State, APP_ICONS, DEFAULT_THEME } from 'client/utils'
import { setPageState } from 'client/store/actions'
import { useAppContext } from 'client/hooks'

import SearchForm from './SearchForm/search-form'
import ListNav from './ListNav/list-nav'

import surveyBrowseImgLight from 'src/client/assets/survey-browse-light.png'
import surveyBrowseImgDark from 'src/client/assets/survey-browse-dark.png'

const surveyBrowseImg = {
  light: surveyBrowseImgLight,
  dark: surveyBrowseImgDark,
}

const BrowseQuestionsPage = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const { setBrowseQuestionsPageState, browseQuestionsPageState } = useAppContext()

  const apiUser = useSelector((state: State) => state.api.user)

  const { tabKey, user, categories, search, pageNo } = browseQuestionsPageState

  const { accountStatus } = useSelector((state: State) => state.app)

  const form = useForm({
    mode: 'onChange',
    defaultValues: {
      categories: [],
      search: '',
    },
  })

  useEffect(() => {
    form.reset({
      categories,
      search,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { data, refetch, isFetching, isLoading } = useGetQuestions({
    params: {
      filter: tabKey,
      user,
      categories,
      search,
      pageNo,
    },
    onSuccess: data => {
      form.reset({
        categories,
        search,
      })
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

  const onSubmitClick = data => {
    if (data.search !== search || data.categories.toString() !== categories.toString()) {
      dispatch(
        setPageState(PageKey.BrowseQuestionsPage, {
          categories: data.categories,
          search: data.search,
        })
      )
    } else {
      refetch()
    }
  }

  const showMenu =
    isAccountFull(accountStatus) &&
    tabKey !== Filter.All &&
    (!user || user._id.toString() === apiUser._id.toString())

  const FORM_CONFIG = useMemo(() => {
    return [
      {
        filter: Filter.NotAnswered,
        label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
          Filter.NotAnswered
        ],
        icon: APP_ICONS.notAnswered,
      },
      {
        filter: Filter.Answered,
        label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
          Filter.Answered
        ],
        icon: APP_ICONS.answered,
      },
      {
        filter: Filter.Created,
        label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
          Filter.Created
        ],
        icon: APP_ICONS.created,
      },
      {
        filter: Filter.Followed,
        label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
          Filter.Followed
        ],
        icon: APP_ICONS.followed,
      },
      {
        filter: Filter.Terminated,
        label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
          Filter.Terminated
        ],
        icon: APP_ICONS.terminate,
      },
      {
        filter: Filter.All,
        label: '',
        icon: null,
      },
    ]
  }, [t])

  const visibleMenuItems = FORM_CONFIG.filter(({ label }) => label)

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <SectionContainer name={PageKey.BrowseQuestionsPage} noBottomSpacing>
        <FluidMenu
          imageSrc={surveyBrowseImg[currentTheme]}
          imageHeight="90px"
          menuItems={visibleMenuItems.map(({ label, icon }) => ({
            label,
            icon,
            disabled: !showMenu,
            onClick: i => {
              if (!isFetching) {
                dispatch(
                  setPageState(PageKey.BrowseQuestionsPage, {
                    tab: visibleMenuItems[i].filter,
                    pageNo: 1,
                  })
                )
              }
            },
          }))}
          activeItemIndex={visibleMenuItems.findIndex(item => item.filter === tabKey)}
        >
          <div style={{ maxWidth: 450, margin: '0 auto' }}>
            <SearchForm
              form={form}
              isLoading={isFetching}
              onSubmitClick={onSubmitClick}
            />
          </div>
        </FluidMenu>
        <Divider section />
        <ListNav data={data} isLoading={isLoading || isFetching} />
      </SectionContainer>
      <Divider hidden section />
      <QuestionsList activePage={pageNo} isLoading={isFetching} data={data?.data} />
    </>
  )
}

export default BrowseQuestionsPage
