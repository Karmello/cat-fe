import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Header, Button, Icon, Step, Divider, Statistic, Placeholder } from 'semantic-ui-react'

import { getPageByKey } from 'client/helpers/index'
import { readStats } from 'client/http/index'
import dict from 'client/components/dictionary'
import { PageKey, TStore, TStats } from 'utils/index'

const HomePage = ({ user }) => {
  //
  const [statsData, setStatsData] = useState<TStats>({
    count: {
      users: 0,
      questions: 0,
    },
  })
  const { push } = useHistory()

  const goToAuthPage = () => push(getPageByKey(PageKey.AuthPage).path)

  useEffect(() => {
    readStats().then(res => setStatsData(res.data))
  }, [])

  return (
    <>
      <Header
        as="h2"
        dividing
        icon={<Icon name="handshake outline" color="blue" />}
        content={dict.welcomeToTheApp}
      />
      <Divider hidden />
      <Statistic.Group size="small">
        <Statistic>
          <Statistic.Value>{statsData.count.users}</Statistic.Value>
          <Statistic.Label>{dict[statsData.count.users === 1 ? 'user' : 'users']}</Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{statsData.count.questions}</Statistic.Value>
          <Statistic.Label>
            {dict[statsData.count.questions === 1 ? 'question' : 'questions']}
          </Statistic.Label>
        </Statistic>
      </Statistic.Group>
      <Divider hidden />
      <Step.Group fluid vertical>
        <Step>
          <Icon name="browser" color="red" />
          <Step.Content>
            <Step.Title>{dict.browse}</Step.Title>
            <Step.Description>{dict.browseFeatureDescription}</Step.Description>
          </Step.Content>
        </Step>
        <Step>
          <Icon name="checkmark" color="red" />
          <Step.Content>
            <Step.Title>{dict.answer}</Step.Title>
            <Step.Description>{dict.answerFeatureDescription}</Step.Description>
          </Step.Content>
        </Step>
        <Step>
          <Icon name="question circle" color="red" />
          <Step.Content>
            <Step.Title>{dict.create}</Step.Title>
            <Step.Description>{dict.createFeatureDescription}</Step.Description>
          </Step.Content>
        </Step>
      </Step.Group>
      <Divider hidden />
      {!user && (
        <>
          <Divider hidden />
          <Button floated="right" color="blue" onClick={goToAuthPage}>
            {dict.myAccount}
          </Button>
        </>
      )}
    </>
  )
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(HomePage)
