import { Header, Segment, Popup, Icon } from 'semantic-ui-react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import isEmpty from 'lodash/isEmpty'

import { IQuestion } from 'atw-shared/utils'
import { APP_ICONS, State } from 'client/utils'
import { UserAvatar } from 'client/components'
import { useDate } from 'client/hooks'

type Props = {
  data: IQuestion
}

const Heading = ({ data }: Props) => {
  const { t } = useTranslation()
  const { passedSince } = useDate()
  const { APP_LANG } = useSelector((state: State) => state.environment)

  const hideAnswersCountInfo = !data?.meta?.voting || isEmpty(data.meta?.voting)

  return (
    <Segment basic>
      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
        <div style={{ paddingRight: '25px' }}>
          <UserAvatar customUserId={String(data.creatorId)} size="M" />
        </div>
        <div style={{ flex: 1 }}>
          <Header as="h5">
            <Header style={{ fontStyle: 'italic' }}>{data.text}</Header>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div style={{ paddingRight: 15, paddingBottom: 5 }}>
                <Header.Subheader>
                  <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
                    <span style={{ whiteSpace: 'nowrap', marginRight: 5 }}>
                      {t('question.content.creationTimePassed', {
                        timePassed: passedSince(data.createdAt, APP_LANG),
                      })}
                    </span>
                    <span style={{ whiteSpace: 'nowrap' }}>
                      {t('question.content.creationDateTime', {
                        dateTime: new Date(data.createdAt).toLocaleString(),
                      })}
                    </span>
                  </div>
                </Header.Subheader>
                {!hideAnswersCountInfo && (
                  <Header.Subheader>
                    {t('question.content.numOfVotesInfo', {
                      count: data.meta?.voting?.answersCount,
                    })}
                  </Header.Subheader>
                )}
              </div>
              {data.meta?.isFollowedByRequestor && (
                <div>
                  <Popup
                    inverted
                    content={t('question.content.followed')}
                    trigger={<Icon {...APP_ICONS.followed} size="large" />}
                  />
                </div>
              )}
            </div>
          </Header>
        </div>
      </div>
    </Segment>
  )
}

export default Heading
