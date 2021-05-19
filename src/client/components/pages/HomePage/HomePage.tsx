import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Divider } from 'semantic-ui-react'

import { TStore } from 'utils/index'
import { readStats } from 'client/http/index'
import { storeStatsData } from 'client/store/actions'

import Steps from './Steps/HomePage.steps'
import Stats from './Stats/HomePage.stats'
import Info from './Info/HomePage.info'

const HomePage = ({ stats }) => {
  //
  const dispatch = useDispatch()

  useEffect(() => {
    readStats().then(res => dispatch(storeStatsData(res.data)))
  }, [dispatch])

  return (
    <div style={{ margin: '0 auto', maxWidth: '700px' }}>
      <Steps />
      <Divider hidden section />
      <Stats stats={stats} />
      <Divider hidden section />
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <Info />
      </div>
      <Divider hidden section />
    </div>
  )
}

export default connect((store: TStore) => ({
  stats: store.remoteData.stats,
}))(HomePage)
