import React from 'react'
import { connect } from 'react-redux'

import { TStore } from 'utils/index'

const ProfilePage = ({ userData }) => (
  <div>
    <pre>{JSON.stringify(userData, null, 2)}</pre>
  </div>
)

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(ProfilePage)
