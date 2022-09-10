import { useDispatch } from 'react-redux'
import { Divider } from 'semantic-ui-react'

import { SectionContainer, QuestionsList, FluidMenu } from 'client/components'
import { useBrowseQuestionsContext, useStoreData } from 'client/hooks'
import { isAccountFull } from 'client/hooks/useStoreData'
import { useGetQuestions } from 'client/api'
import { PageKey } from 'client/utils'
import { setBrowseQuestionsFilter } from 'client/store/actions'

import SearchForm from './search-form'
import ListNav from './list-nav'
import { FORM_CONFIG } from './constants'

const BrowseQuestionsPage = () => {
  const dispatch = useDispatch()
  const { activePage, setActivePage } = useBrowseQuestionsContext()
  const { page } = useStoreData()

  const {
    data: questionsData,
    isLoading: isLoadingQuestions,
    isFetching: isFetchingQuestions,
  } = useGetQuestions()

  const showMenu = isAccountFull() && !page.browseQuestionsUserFilter
  const visibleMenuItems = FORM_CONFIG.filter(({ label }) => label)

  return (
    <>
      <SectionContainer name={PageKey.BrowseQuestionsPage}>
        <FluidMenu
          menuItems={visibleMenuItems.map(({ label, icon }) => ({
            label,
            icon,
            onClick: i => {
              if (!isFetchingQuestions) {
                dispatch(setBrowseQuestionsFilter(visibleMenuItems[i].filter))
                setActivePage(1)
              }
            },
          }))}
          activeItemIndex={visibleMenuItems.findIndex(
            item => item.filter === page.browseQuestionsFilter
          )}
          hideMenu={!showMenu}
        >
          <div style={{ maxWidth: 450, margin: '0 auto' }}>
            <SearchForm isLoading={isFetchingQuestions} />
          </div>
        </FluidMenu>
        <Divider section />
        <ListNav
          data={questionsData}
          isLoading={isLoadingQuestions || isFetchingQuestions}
        />
      </SectionContainer>
      <Divider hidden section />
      <QuestionsList
        activePage={activePage}
        isLoading={isFetchingQuestions}
        data={questionsData.data}
      />
    </>
  )
}

export default BrowseQuestionsPage
