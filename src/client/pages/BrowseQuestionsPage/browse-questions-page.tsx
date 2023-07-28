import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Divider } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'

import { SectionContainer, QuestionsList, FluidMenu } from 'client/components'
import { useSnackBar, useStoreData } from 'client/hooks'
import { useGetQuestions } from 'client/api'
import { PageKey, State } from 'client/utils'
import { setPageState } from 'client/store/actions'

import SearchForm from './SearchForm/search-form'
import ListNav from './ListNav/list-nav'
import { FORM_CONFIG } from './constants'
import { Filter } from 'atw-shared/utils'

const BrowseQuestionsPage = () => {
  const dispatch = useDispatch()
  const { displaySnackBar } = useSnackBar()
  const { isAccountFull } = useStoreData()

  const apiUser = useSelector((state: State) => state.api.user)

  const { tab, user, categories, search, pageNo } = useSelector(
    (state: State) => state.page.BROWSE_QUESTIONS_PAGE
  )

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
      filter: tab,
      userFilter: user,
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
        dispatch(setPageState(PageKey.BrowseQuestionsPage, { pageNo: 1 }))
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
    tab !== Filter.All &&
    (!user || user.id === apiUser._id)

  const visibleMenuItems = FORM_CONFIG.filter(({ label }) => label)

  return (
    <>
      <SectionContainer name={PageKey.BrowseQuestionsPage}>
        <FluidMenu
          menuItems={visibleMenuItems.map(({ label, icon }) => ({
            label,
            icon,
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
          activeItemIndex={visibleMenuItems.findIndex(item => item.filter === tab)}
          hideMenu={!showMenu}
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
