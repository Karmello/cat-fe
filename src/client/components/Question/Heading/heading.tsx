import { Header, Segment, Label } from 'semantic-ui-react'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import isEmpty from 'lodash/isEmpty'
import moment from 'moment'

import { AccountStatus, IQuestion } from 'atw-shared/utils'
import { ModalName, State, DATE_TIME_FORMAT } from 'client/utils'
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
          <div style={{ minHeight: '35px', marginBottom: '15px' }}>
            {questionCategories &&
              data.categories?.map(categoryId => (
                <Label
                  key={categoryId}
                  content={questionCategories.find(c => c.key === categoryId).text}
                  color="blue"
                  basic
                  size="large"
                  style={{ margin: '0 5px 5px 0' }}
                />
              ))}
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
            }}
          >
            <div
              style={{
                paddingRight: '15px',
                paddingBottom: '5px',
                minHeight: '60px',
              }}
            >
              <Header as="h5" color="grey">
                <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
                  <span style={{ whiteSpace: 'nowrap', marginRight: '5px' }}>
                    {t('question.content.creationTimePassed', {
                      timePassed: passedSince(data.createdAt, APP_LANG),
                    })}
                  </span>
                  <span style={{ whiteSpace: 'nowrap' }}>
                    {t('question.content.creationDateTime', {
                      dateTime: moment(data.createdAt).format(DATE_TIME_FORMAT),
                    })}
                  </span>
                </div>
                {data.terminatedAt && (
                  <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
                    <span style={{ whiteSpace: 'nowrap', marginRight: '5px' }}>
                      {t('question.content.terminationTimePassed', {
                        timePassed: passedSince(data.terminatedAt, APP_LANG),
                      })}
                    </span>
                    <span style={{ whiteSpace: 'nowrap' }}>
                      {t('question.content.terminationDateTime', {
                        dateTime: moment(data.terminatedAt).format(DATE_TIME_FORMAT),
                      })}
                    </span>
                  </div>
                )}
                {!hideAnswersCountInfo &&
                  t('question.content.numOfVotesInfo', {
                    count: data.meta?.voting?.answersCount,
                  })}
              </Header>
            </div>
          </div>
        </div>
        <div style={{ paddingLeft: '25px' }}>
          <UserAvatar
            size="M"
            customUserId={String(data.creatorId)}
            onClick={accountStatus !== AccountStatus.UNKNOWN && onAvatarClick}
          />
        </div>
      </div>
      <Header
        as="h3"
        style={{
          fontStyle: 'italic',
          marginTop: '25px',
          backgroundColor: 'lightblue',
          borderRadius: '5px',
          padding: '10px 20px 10px 20px',
        }}
      >
        {data.text}
      </Header>
    </Segment>
  )
}

export default Heading
