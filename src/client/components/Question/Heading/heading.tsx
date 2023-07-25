import { Header, Segment, Label } from 'semantic-ui-react'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import isEmpty from 'lodash/isEmpty'

import { AccountStatus, IQuestion } from 'atw-shared/utils'
import { ModalName, State } from 'client/utils'
import { UserAvatar } from 'client/components'
import { useDate, usePage } from 'client/hooks'
import { useGetQuestionCategories } from 'client/api'
import { toggleModal } from 'client/store/actions'

type Props = {
  data: IQuestion
}

const Heading = ({ data }: Props) => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { passedSince } = useDate()
  const { navigateTo } = usePage()
  const { APP_LANG } = useSelector((state: State) => state.environment)
  const { accountStatus } = useSelector((state: State) => state.app)

  const { data: questionCategories } = useGetQuestionCategories({})

  const hideAnswersCountInfo = !data?.meta?.voting || isEmpty(data.meta?.voting)

  const onAvatarClick = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false, null))
    navigateTo({ path: '/profile?_id=' + data.creatorId })
  }

  return (
    <Segment basic>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <Header as="h5">
            <Header
              style={{
                fontStyle: 'italic',
                marginTop: 0,
              }}
            >
              {data.text}
            </Header>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-start',
              }}
            >
              <div style={{ paddingRight: '15px', paddingBottom: '5px' }}>
                <Header.Subheader>
                  <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
                    <span style={{ whiteSpace: 'nowrap', marginRight: '5px' }}>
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
                {data.terminatedAt && (
                  <Header.Subheader>
                    <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
                      <span style={{ whiteSpace: 'nowrap', marginRight: '5px' }}>
                        {t('question.content.terminationTimePassed', {
                          timePassed: passedSince(data.terminatedAt, APP_LANG),
                        })}
                      </span>
                      <span style={{ whiteSpace: 'nowrap' }}>
                        {t('question.content.terminationDateTime', {
                          dateTime: new Date(data.terminatedAt).toLocaleString(),
                        })}
                      </span>
                    </div>
                  </Header.Subheader>
                )}
                {!hideAnswersCountInfo && (
                  <Header.Subheader>
                    {t('question.content.numOfVotesInfo', {
                      count: data.meta?.voting?.answersCount,
                    })}
                  </Header.Subheader>
                )}
              </div>
            </div>
            <div style={{ minHeight: '35px', marginTop: '15px' }}>
              {questionCategories &&
                data.categories?.map(categoryId => (
                  <Label
                    key={categoryId}
                    content={questionCategories.find(c => c.key === categoryId).text}
                    color="blue"
                    basic
                    style={{ margin: '0 5px 5px 0' }}
                  />
                ))}
            </div>
          </Header>
        </div>
        <div style={{ paddingLeft: '25px' }}>
          <UserAvatar
            size="M"
            customUserId={String(data.creatorId)}
            onClick={accountStatus !== AccountStatus.UNKNOWN && onAvatarClick}
          />
        </div>
      </div>
    </Segment>
  )
}

export default Heading
