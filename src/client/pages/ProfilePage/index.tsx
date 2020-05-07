import React from 'react'
import { connect } from 'react-redux'

import { IUser } from 'shared/utils/index'
import { TStore } from 'utils/index'

type TProps = {
  userData: IUser
}

const ProfilePage = ({ userData }: TProps) => <>{JSON.stringify(userData)}</>

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(ProfilePage)
