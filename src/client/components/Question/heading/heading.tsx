import { Header, Segment, Divider } from 'semantic-ui-react'

import { UserAvatar } from 'client/components'
import { useStoreData } from 'client/hooks'
import { ModalName } from 'client/utils'
import dict from 'client/dictionary'

const Heading = () => {
  const {
    api: { questions, question },
    modal: {
      [ModalName.QuestionModal]: { questionId },
    },
  } = useStoreData()

  const { creatorId, text, createdAt, voting } =
    question || questions.data.find(q => q._id === questionId)

  return (
    <Segment basic>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ paddingRight: '25px' }}>
          <UserAvatar customUserId={String(creatorId)} size="M" />
        </div>
        <div style={{ flex: 1 }}>
          <Header as="h5">
            <Header style={{ fontStyle: 'italic' }}>{text}</Header>
            <Header.Subheader>
              {dict.modals.question.content.creationDateInfo(createdAt)}
            </Header.Subheader>
            {voting && (
              <>
                <Divider hidden />
                <Header.Subheader>
                  {dict.modals.question.content.numOfVotesInfo(voting.answersCount)}
                </Header.Subheader>
              </>
            )}
          </Header>
        </div>
      </div>
    </Segment>
  )
}

export default Heading
