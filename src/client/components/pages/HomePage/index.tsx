import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Divider } from 'semantic-ui-react'

import { PageKey, TStore } from 'utils/index'
import { readStats } from 'client/http/index'
import { storeStatsData } from 'client/store/actions'
import { PageSection } from 'client/components/index'

import Steps from './Steps/index'
import Stats from './Stats/index'
import Info from './Info/index'

const HomePage = ({ user, stats }) => {
  //
  const dispatch = useDispatch()

  useEffect(() => {
    readStats().then(res => dispatch(storeStatsData(res.data)))
  }, [dispatch])

  return (
    <PageSection name={PageKey.HomePage}>
      <div style={{ margin: '0 auto', maxWidth: '650px' }}>
        <Steps />
        <Divider hidden />
        <Stats stats={stats} />
        <Divider hidden section />
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <Info user={user} />
        </div>
        <Divider hidden section />
      </div>
    </PageSection>
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    user: store.remoteData.user,
    stats: store.remoteData.stats,
  })
)(HomePage)
