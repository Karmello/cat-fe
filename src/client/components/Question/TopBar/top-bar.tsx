import { useLocation } from 'react-router-dom'

import { useCreateAnswer, useUpdateAnswer } from 'client/api'
import { useQuestionContext } from 'client/hooks'

import ContextMenu from './ContextMenu/context-menu'
import Nav from './Nav/nav'

import styles from './top-bar.module.scss'

const TopBar = () => {
  const { pathname } = useLocation()

  const { isLoading: isCreatingAnswer } = useCreateAnswer()
  const { isLoading: isUpdatingAnswer } = useUpdateAnswer()

  const { currentQuestions, isInReanswerMode, isMakingRequest } = useQuestionContext()

  const displayNav =
    ['/home', '/browse'].includes(pathname) && currentQuestions?.data.length > 1

  return (
    <div className={styles.topBar}>
      <div>
        <ContextMenu
          isDisabled={
            isMakingRequest || isCreatingAnswer || isUpdatingAnswer || isInReanswerMode
          }
        />
      </div>
      <div>
        {displayNav && (
          <Nav
            currentQuestions={currentQuestions}
            isBlocked={isInReanswerMode || isMakingRequest}
          />
        )}
      </div>
    </div>
  )
}

export default TopBar
