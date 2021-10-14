import React from 'react'
import { connect } from 'react-redux'

import { TStore, PageKey } from 'utils/index'
import { navigateTo, handleLogout } from 'client/helpers/index'
import dict from 'dictionary/index'

import AppBarView from './AppBarView'

const AppBar = ({ currentAccountStatus, currentPageKey, error, user, environment }) => {
  //
  const _navigateTo = (pageKey: PageKey) => {
    navigateTo(pageKey, pageKey === PageKey.ProfilePage ? { _id: user._id } : null)
  }

  if (currentPageKey === PageKey.RootPage) return null

  return (
    <AppBarView
      navigateTo={_navigateTo}
      handleLogout={handleLogout}
      currentAccountStatus={currentAccountStatus}
      disabled={currentPageKey === PageKey.ErrorPage && dict.errorPage.errors[error].reload}
      donationPaymentLink={environment.DONATION_PAYMENT_LINK}
    />
  )
}

export default connect((store: TStore) => ({
  currentAccountStatus: store.app.currentAccountStatus,
  currentPageKey: store.app.currentPageKey,
  error: store.app.error,
  user: store.remoteData.user,
  environment: store.environment,
}))(AppBar)
