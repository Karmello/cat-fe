import { useDispatch } from 'react-redux'
import { Divider } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'

import { SectionContainer, QuestionsList, FluidMenu } from 'client/components'
import { useStoreData, useSnackBar } from 'client/hooks'
import { isAccountFull } from 'client/hooks/useStoreData'
import { useGetQuestions } from 'client/api'
import { PageKey } from 'client/utils'
import { setPageState } from 'client/store/actions'

import SearchForm from './search-form'
import ListNav from './list-nav'
import { FORM_CONFIG } from './constants'

const BrowseQuestionsPage = () => {
  const dispatch = useDispatch()
  const { page } = useStoreData()
  const { displaySnackBar } = useSnackBar()

  const form = useForm({
    mode: 'onChange',
    defaultValues: {
      search: '',
    },
  })

  const { data, refetch, isFetching, isLoading } = useGetQuestions({
    params: {
      filter: page.BROWSE_QUESTIONS_PAGE.tab,
      userFilter: page.BROWSE_QUESTIONS_PAGE.user,
      search: page.BROWSE_QUESTIONS_PAGE.search,
      pageNo: page.BROWSE_QUESTIONS_PAGE.pageNo,
    },
    onSuccess: () => {
      // reset(null, { keepValues: true, de })
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const showMenu = isAccountFull() && !page.BROWSE_QUESTIONS_PAGE.tab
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
          activeItemIndex={visibleMenuItems.findIndex(
            item => item.filter === page.BROWSE_QUESTIONS_PAGE.tab
          )}
          hideMenu={!showMenu}
        >
          <div style={{ maxWidth: 450, margin: '0 auto' }}>
            <SearchForm form={form} isLoading={isFetching} onSubmit={refetch} />
          </div>
        </FluidMenu>
        <Divider section />
        <ListNav data={data} isLoading={isLoading || isFetching} />
      </SectionContainer>
      <Divider hidden section />
      <QuestionsList
        activePage={page.BROWSE_QUESTIONS_PAGE.pageNo}
        isLoading={isFetching}
        data={data?.data}
      />
    </>
  )
}

export default BrowseQuestionsPage
