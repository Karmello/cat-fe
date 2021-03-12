import { FunctionComponent } from 'react'

import { PageKey } from 'utils/index'

type TPage = {
  key: PageKey
  path: string
  component: FunctionComponent
  disableInitialLoadEnter?: boolean
  allowWithoutAuth?: boolean
  wide?: boolean
}

export default TPage
