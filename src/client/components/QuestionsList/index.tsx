import React from 'react'
import { useDispatch } from 'react-redux'
import { Divider, Placeholder, Button } from 'semantic-ui-react'

import { IQuestion, READ_QUESTIONS_MAX } from 'shared/utils/index'
import { toggleModal } from 'client/store/actions/index'
import { navigateTo, scrollToQuestionListSection } from 'client/helpers/index'
import { MyDivider } from 'client/components/index'
import { useStoreData } from 'client/hooks'

import {
  PageKey,
  ModalName,
  FormName,
  QUESTION_LIST_ITEM_SHOW_DELAY,
  SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS,
} from 'utils/index'

import ListItem from './list-item'
import Nav from './nav'

type TProps = {
  questions: { count: number; data: IQuestion[] }
  activePage?: number
  isLoading?: boolean
  animationDelay?: number
  hideNav?: boolean
  onPageNoChange?: (pageNo: number) => void
}

const onScrollUpBtnClick = () => scrollToQuestionListSection()

const QuestionsList = ({ questions, activePage = 1, isLoading = false, hideNav, onPageNoChange }: TProps) => {
  //
  const { form } = useStoreData()
  const dispatch = useDispatch()

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]
  const totalPages = Math.ceil(questions.count / READ_QUESTIONS_MAX)

  return (
    <>
      <div id="questionListSection" style={{ minHeight: '700px' }}>
        <Divider hidden />
        {!hideNav && (
          <>
            <Nav
              questions={questions}
              totalPages={totalPages}
              activePage={activePage}
              onPageNoChange={onPageNoChange}
              hideNav
            />
            <MyDivider />
          </>
        )}
        <div style={{ height: '15px' }}>
          {isLoading && (
            <Placeholder fluid>
              <Placeholder.Line />
            </Placeholder>
          )}
        </div>
        {!hideNav && <Divider hidden />}
        <div style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'space-around' }}>
          {questions.data.map((item: IQuestion, i) => {
            //
            const onItemClick = () =>
              !isLoading &&
              dispatch(
                toggleModal(
                  ModalName.QuestionModal,
                  true,
                  item._id.toString(),
                  (activePage - 1) * READ_QUESTIONS_MAX + i + 1
                )
              )

            const onAvatarClick = () =>
              !isLoading && navigateTo(PageKey.ProfilePage, { _id: item.creatorId.toString() })

            let key = `${browseQuestionsForm.filter}_${item._id}`
            if (browseQuestionsForm.userFilter) key += `_${browseQuestionsForm.userFilter._id}`

            return (
              <div
                key={key}
                style={{
                  flexGrow: 1,
                  flexBasis: '33%',
                  minWidth: '300px',
                  maxWidth: '400px',
                }}
              >
                <div style={{ cursor: 'pointer', height: '100%' }} onClick={onItemClick}>
                  <ListItem
                    index={i}
                    activePage={activePage}
                    animationDelay={Math.round(
                      QUESTION_LIST_ITEM_SHOW_DELAY /
                        (questions.data.length < READ_QUESTIONS_MAX ? questions.data.length : READ_QUESTIONS_MAX)
                    )}
                    item={item}
                    onItemClick={onItemClick}
                    onAvatarClick={onAvatarClick}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
      {!hideNav && (
        <>
          {questions.count >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS && (
            <>
              <Divider hidden section />
              <Nav
                questions={questions}
                totalPages={totalPages}
                activePage={activePage}
                onPageNoChange={onPageNoChange}
                hideTotal
              />
              <Divider hidden />
              <Button floated="right" icon="angle double up" onClick={onScrollUpBtnClick} />
            </>
          )}
        </>
      )}
    </>
  )
}

export default QuestionsList
