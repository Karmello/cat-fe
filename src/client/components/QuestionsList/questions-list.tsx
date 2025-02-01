import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { AppList, AppFlexContainer, AppFlexItem } from 'client/ui-building-blocks'
import { IQuestion } from 'cat-shared/utils'
import { QuestionModal } from 'client/components'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'
import { type TGetQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import QuestionListItem from './question-list-item'

type Props = {
  questionsData: TGetQuestionsData
  isLoading: boolean
  isFetching: boolean
  title?: string
  pageSize: number
  activePage?: number
}

const QuestionsList = ({
  questionsData = { count: 0, data: [] },
  isLoading,
  isFetching,
  pageSize,
  title,
  activePage,
}: Props) => {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  const { navigateTo } = usePage()

  const { listActiveQuestionId, setBrowseQuestionsPageState } = useAppContext()

  const { showQuestionModal, toggleQuestionModal, closeAllModals } =
    useModalDialogContext()

  useEffect(() => {
    if (listActiveQuestionId) {
      toggleQuestionModal(true)
    } else {
      closeAllModals()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listActiveQuestionId])

  const onPageChange = (pageNo: number) => {
    if (!isLoading && !isFetching) {
      setBrowseQuestionsPageState(state => ({ ...state, pageNo }))
    }
  }

  const renderItem = (item: IQuestion) => {
    const onItemClick = () => {
      if (!isLoading && !isFetching) {
        navigateTo({
          path: pathname,
          query: { questionId: item._id.toString() },
          preventScroll: true,
        })
      }
    }

    return (
      <AppFlexItem
        key={item._id.toString()}
        flexGrow={1}
        flexBasis="30%"
        minWidth="300px"
      >
        <QuestionListItem
          key={item._id.toString()}
          activePage={activePage}
          item={item}
          isFetching={isLoading || isFetching}
          onItemClick={onItemClick}
        />
      </AppFlexItem>
    )
  }

  return (
    <>
      <AppList
        id="questions-list"
        data={questionsData}
        title={title}
        isLoading={isLoading}
        isFetching={isFetching}
        noItemsMsg={t('common.info.nothingToDisplay')}
        pageSize={pageSize}
        activePage={activePage}
        onPageChange={onPageChange}
      >
        <AppFlexContainer rowGap="15px" columnGap="15px">
          {questionsData.data?.map(renderItem)}
        </AppFlexContainer>
      </AppList>
      <QuestionModal
        questionsData={questionsData}
        question={questionsData.data.find(q => q._id.toString() === listActiveQuestionId)}
        open={showQuestionModal}
      />
    </>
  )
}

export default QuestionsList
