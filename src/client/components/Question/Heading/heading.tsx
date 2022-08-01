import { Header, Segment } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'

import { UserAvatar } from 'client/components'
import { useCurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

const Heading = () => {
  const { currentQuestion } = useCurrentQuestionContext()

  const hideAnswersCountInfo = !currentQuestion?.voting || isEmpty(currentQuestion.voting)

  return (
    <Segment basic>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ paddingRight: '25px' }}>
          <UserAvatar customUserId={String(currentQuestion.creatorId)} size="M" />
        </div>
        <div style={{ flex: 1 }}>
          <Header as="h5">
            <Header style={{ fontStyle: 'italic' }}>{currentQuestion.text}</Header>
            <Header.Subheader>
              {dict.modals.question.content.creationDateInfo(currentQuestion.createdAt)}
            </Header.Subheader>
            <Header.Subheader
              style={{ visibility: hideAnswersCountInfo ? 'hidden' : 'visible' }}
            >
              {dict.modals.question.content.numOfVotesInfo(
                currentQuestion.voting?.answersCount
              )}
            </Header.Subheader>
          </Header>
        </div>
      </div>
    </Segment>
  )
}

export default Heading
