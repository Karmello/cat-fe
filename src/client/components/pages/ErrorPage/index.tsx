import React, { useEffect } from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'
import { Message, Icon } from 'semantic-ui-react'

import { AppError } from 'shared/utils/index'
import { TStore, PageKey, ERROR_PAGE_RELOAD_DELAY } from 'utils/index'
import { getPageByKey } from 'client/helpers/index'
import dict from 'dictionary/index'

type TProps = {
  dispatch: Dispatch
  error: AppError
}

const ErrorPage = (props: TProps) => {
  //
  const { dispatch, error } = props
  const errorConfig = dict.errorPage.errors[error]

  useEffect(() => {
    if (error) {
      if (errorConfig && errorConfig.reload) {
        setTimeout(() => {
          window.location.assign(getPageByKey(PageKey.RootPage).path)
        }, ERROR_PAGE_RELOAD_DELAY)
      }
    }
  }, [dispatch, error, errorConfig])

  if (!error || !errorConfig) return null

  return (
    <Message icon error>
      <Icon name={errorConfig.icon} loading={errorConfig.reload} />
      <Message.Content>
        <Message.Header>{errorConfig.header}</Message.Header>
        {errorConfig.content}
      </Message.Content>
    </Message>
  )
}

export default connect((store: TStore) => ({
  error: store.app.error,
}))(ErrorPage)
