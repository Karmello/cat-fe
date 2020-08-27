import React, { useEffect } from 'react'
import { Message, Icon } from 'semantic-ui-react'

import { PageKey, ERROR_PAGE_RELOAD_DELAY } from 'utils/index'
import { getPageByKey } from 'client/helpers'
import dict from 'client/components/dictionary'

const ErrorPage = () => {
  //
  useEffect(() => {
    setTimeout(() => {
      window.location.assign(getPageByKey(PageKey.RootPage).path)
    }, ERROR_PAGE_RELOAD_DELAY)
  }, [])

  return (
    <Message icon error>
      <Icon name="circle notched" loading />
      <Message.Content>
        <Message.Header>{dict.error}</Message.Header>
        {dict.somethingWentWrong}
      </Message.Content>
    </Message>
  )
}

export default ErrorPage
