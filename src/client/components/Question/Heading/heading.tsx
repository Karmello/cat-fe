import { Header, Segment } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import isEmpty from 'lodash/isEmpty'

import { UserAvatar } from 'client/components'
import { useDate } from 'client/hooks'
import { IQuestion } from 'atw-shared/utils'

type Props = {
  data: IQuestion
}

const Heading = ({ data }: Props) => {
  const { t } = useTranslation()
  const { passedSince } = useDate()

  const hideAnswersCountInfo = !data?.voting || isEmpty(data.voting)

  return (
    <Segment basic>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ paddingRight: '25px' }}>
          <UserAvatar customUserId={String(data.creatorId)} size="M" />
        </div>
        <div style={{ flex: 1 }}>
          <Header as="h5">
            <Header style={{ fontStyle: 'italic' }}>{data.text}</Header>
            <Header.Subheader>
              {t('question.content.creationDateInfo', {
                timePassed: passedSince(data.createdAt),
                dateTime: new Date(data.createdAt).toLocaleString(),
              })}
            </Header.Subheader>
            <Header.Subheader
              style={{ visibility: hideAnswersCountInfo ? 'hidden' : 'visible' }}
            >
              {t('question.content.numOfVotesInfo', {
                count: data.voting?.answersCount,
              })}
            </Header.Subheader>
          </Header>
        </div>
      </div>
    </Segment>
  )
}

export default Heading
