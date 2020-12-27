import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Header, Button, Icon, Step, Divider, Statistic, Message, Segment } from 'semantic-ui-react'

import { PageKey, TStore } from 'utils/index'
import { getPageByKey, formatNumber } from 'client/helpers/index'
import { readStats } from 'client/http/index'
import { storeStatsData } from 'client/store/actions'
import dict from 'dictionary/index'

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
      <Segment tertiary textAlign="center">
        <Header as="h3">
          <div style={{ position: 'relative', top: '2px' }}>
            <Icon name="handshake outline" color="blue" />
            {dict.homePage.header}
          </div>
        </Header>
      </Segment>
      <Divider hidden />
      {!user && (
        <>
          <div style={{ height: '26px' }}>
            <Button floated="right" color="blue" onClick={goToAuthPage}>
              {dict.homePage.buttons.myAccount}
            </Button>
          </div>
          <Divider hidden />
        </>
      )}
      <Step.Group fluid widths="3">
        <Step>
          <Step.Content>
            <Header as="h4">
              <div style={{ marginBottom: '8px' }}>
                <span style={{ marginRight: '5px' }}>{dict.homePage.steps.browse.title}</span>
                <Icon name="search" color="red" />
              </div>
              <Header.Subheader>{dict.homePage.steps.browse.description}</Header.Subheader>
            </Header>
          </Step.Content>
        </Step>
        <Step>
          <Step.Content>
            <Step.Title>
              <Header as="h4">
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ marginRight: '5px' }}>{dict.homePage.steps.answer.title}</span>
                  <Icon name="checkmark" color="red" />
                </div>
                <Header.Subheader>{dict.homePage.steps.answer.description}</Header.Subheader>
              </Header>
            </Step.Title>
          </Step.Content>
        </Step>
        <Step>
          <Step.Content>
            <Step.Title>
              <Header as="h4">
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ marginRight: '5px' }}>{dict.homePage.steps.create.title}</span>
                  <Icon name="write" color="red" />
                </div>
                <Header.Subheader>{dict.homePage.steps.create.description}</Header.Subheader>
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
            {dict.homePage.stats.answer[stats.count.answers === 1 ? 'singular' : 'plural']}
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{formatNumber(stats.count.questions)}</Statistic.Value>
          <Statistic.Label>
            {dict.homePage.stats.question[stats.count.questions === 1 ? 'singular' : 'plural']}
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{formatNumber(stats.count.users)}</Statistic.Value>
          <Statistic.Label>
            {dict.homePage.stats.user[stats.count.users === 1 ? 'singular' : 'plural']}
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{formatNumber(stats.count.males)}</Statistic.Value>
          <Statistic.Label>
            {dict.homePage.stats.male[stats.count.males === 1 ? 'singular' : 'plural']}
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{formatNumber(stats.count.females)}</Statistic.Value>
          <Statistic.Label>
            {dict.homePage.stats.female[stats.count.females === 1 ? 'singular' : 'plural']}
          </Statistic.Label>
        </Statistic>
      </Statistic.Group>
      <Divider hidden section />
      <Message
        info
        icon="idea"
        header={
          <Header as="h4">
            <div style={{ marginBottom: '15px' }}>{dict.homePage.info.title}</div>
          </Header>
        }
        content={<p style={{ textAlign: 'justify' }}>{dict.homePage.info.description}</p>}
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
