import React, { useEffect } from 'react'
import { Message, Icon } from 'semantic-ui-react'

import { PageKey, ERROR_PAGE_RELOAD_DELAY } from 'utils/index'
import { getPageByKey } from 'client/helpers/index'
import { useStoreData } from 'client/hooks'
import dict from 'dictionary/index'

const ErrorPage = () => {
  //
  const {
    app: { error }
  } = useStoreData()

  const errorConfig = dict.errorPage.errors[error]

  useEffect(() => {
    if (error) {
      if (errorConfig && errorConfig.reload) {
        setTimeout(() => {
          window.location.assign(getPageByKey(PageKey.RootPage).path)
        }, ERROR_PAGE_RELOAD_DELAY)
      }
    }
  }, [error, errorConfig])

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

export default ErrorPage
