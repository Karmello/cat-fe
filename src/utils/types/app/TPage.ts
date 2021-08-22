import { FunctionComponent } from 'react'

import { PageKey } from 'utils/index'

type TPage = {
  key: PageKey
  path: string
  component: FunctionComponent
  authRequired?: boolean
  disableOnInitEnter?: boolean
  disableRedirectToAuth?: boolean
}

export default TPage
