import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Header, Button, Icon, Step, Divider, Statistic, Message } from 'semantic-ui-react'

import { PageKey, TStore } from 'utils/index'
import { getPageByKey, formatNumber } from 'client/helpers/index'
import { readStats } from 'client/http/index'
import { storeStatsData } from 'client/store/actions'
import dict from 'client/components/dictionary'

const HomePage = ({ user, stats }) => {
  //
  const { push } = useHistory()
  const dispatch = useDispatch()

  const goToAuthPage = () => push(getPageByKey(PageKey.AuthPage).path)

  useEffect(() => {
    readStats().then(res => dispatch(storeStatsData(res.data)))
  }, [dispatch])

  return (
    <>
      <Header
        as="h3"
        icon={<Icon name="handshake outline" color="blue" />}
        content={dict.welcomeToTheApp}
      />
      {!user ? (
        <>
          <div style={{ height: '26px' }}>
            <Button floated="right" color="blue" onClick={goToAuthPage}>
              {dict.myAccount}
            </Button>
          </div>
          <Divider hidden />
        </>
      ) : (
        <Divider hidden />
      )}
      <Step.Group fluid widths="3">
        <Step>
          <Step.Content>
            <Header as="h4">
              <div style={{ marginBottom: '8px' }}>
                <span style={{ marginRight: '5px' }}>{dict.browse}</span>
                <Icon name="search" color="red" />
              </div>
              <Header.Subheader>{dict.browseFeatureDescription}</Header.Subheader>
            </Header>
          </Step.Content>
        </Step>
        <Step>
          <Step.Content>
            <Step.Title>
              <Header as="h4">
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ marginRight: '5px' }}>{dict.answer}</span>
                  <Icon name="checkmark" color="red" />
                </div>
                <Header.Subheader>{dict.answerFeatureDescription}</Header.Subheader>
              </Header>
            </Step.Title>
          </Step.Content>
        </Step>
        <Step>
          <Step.Content>
            <Step.Title>
              <Header as="h4">
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ marginRight: '5px' }}>{dict.create}</span>
                  <Icon name="write" color="red" />
                </div>
                <Header.Subheader>{dict.createFeatureDescription}</Header.Subheader>
              </Header>
            </Step.Title>
          </Step.Content>
        </Step>
      </Step.Group>
      <Divider hidden section />
      <Statistic.Group size="tiny" widths="5" color="yellow">
        <Statistic>
          <Statistic.Value>{formatNumber(stats.count.answers)}</Statistic.Value>
          <Statistic.Label>
            {dict[stats.count.answers === 1 ? 'answer' : 'answers']}
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{formatNumber(stats.count.questions)}</Statistic.Value>
          <Statistic.Label>
            {dict[stats.count.questions === 1 ? 'question' : 'questions']}
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{formatNumber(stats.count.users)}</Statistic.Value>
          <Statistic.Label>{dict[stats.count.users === 1 ? 'user' : 'users']}</Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{formatNumber(stats.count.males)}</Statistic.Value>
          <Statistic.Label>{dict[stats.count.males === 1 ? 'male' : 'males']}</Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{formatNumber(stats.count.females)}</Statistic.Value>
          <Statistic.Label>
            {dict[stats.count.females === 1 ? 'female' : 'females']}
          </Statistic.Label>
        </Statistic>
      </Statistic.Group>
      <Divider hidden section />
      <Message
        info
        size="tiny"
        icon="idea"
        header={
          <Header as="h4">
            <div style={{ marginBottom: '15px' }}>{dict.aboutAppTitle}</div>
          </Header>
        }
        content={dict.aboutAppDescription}
      />
    </>
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    user: store.remoteData.user,
    stats: store.remoteData.stats,
  })
)(HomePage)
