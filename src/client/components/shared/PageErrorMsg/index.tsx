import React from 'react'
import { Message } from 'semantic-ui-react'

import { PageError } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  pageError: PageError
}

export default (props: TProps) => {
  //
  let Content = null

  switch (props.pageError) {
    case PageError.NoSuchUserError:
      Content = (
        <Message
          error
          icon="user"
          header={dict.profilePage.noUserInfo.header}
          content={dict.profilePage.noUserInfo.description}
        />
      )
      break
    case PageError.NoSuchQuestionError:
      Content = (
        <Message
          error
          icon="question circle outline"
          header={dict.questionPage.noQuestionInfo.header}
          content={dict.questionPage.noQuestionInfo.description}
        />
      )
      break
  }

  return <div style={{ maxWidth: '700px', margin: '0 auto' }}>{Content}</div>
}
