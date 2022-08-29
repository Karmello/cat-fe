import { CSSProperties, FunctionComponent } from 'react'

import { PageKey } from 'client/utils'

type PageConfig = {
  key: PageKey
  path: string
  component: FunctionComponent
  authRequired?: boolean
  disableOnInitEnter?: boolean
  disableRedirectToAuth?: boolean
  style?: CSSProperties
}

export default PageConfig
