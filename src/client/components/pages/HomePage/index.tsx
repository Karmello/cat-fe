import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Divider } from 'semantic-ui-react'

import { TStore } from 'utils/index'
import { readStats } from 'client/http/index'
import { storeStatsData } from 'client/store/actions'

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
    <div style={{ margin: '0 auto', maxWidth: '700px' }}>
      <Steps />
      <Divider hidden />
      <Stats stats={stats} />
      <Divider hidden section />
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <Info user={user} />
      </div>
      <Divider hidden section />
    </div>
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    user: store.remoteData.user,
    stats: store.remoteData.stats,
  })
)(HomePage)
