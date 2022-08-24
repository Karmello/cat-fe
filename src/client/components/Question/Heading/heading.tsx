import { Header, Segment } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import isEmpty from 'lodash/isEmpty'

import { UserAvatar } from 'client/components'
import { useGetQuestion, useDate } from 'client/hooks'

const Heading = () => {
  const { t } = useTranslation()
  const { passedSince } = useDate()
  const { data } = useGetQuestion()

  const currentQuestion = data?.data[0]
  if (!currentQuestion) return null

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
              {t('question.content.creationDateInfo', {
                timePassed: passedSince(currentQuestion.createdAt),
              })}
            </Header.Subheader>
            <Header.Subheader
              style={{ visibility: hideAnswersCountInfo ? 'hidden' : 'visible' }}
            >
              {t('question.content.numOfVotesInfo', {
                count: currentQuestion.voting?.answersCount,
              })}
            </Header.Subheader>
          </Header>
        </div>
      </div>
    </Segment>
  )
}

export default Heading
