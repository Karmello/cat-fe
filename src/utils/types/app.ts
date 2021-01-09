import { FunctionComponent } from 'react'

import { PageKey } from 'utils/index'

export type TPage = {
  key: PageKey
  path: string
  component: FunctionComponent
  disableInitialLoadEnter?: boolean
  allowWithoutAuth?: boolean
  wide?: boolean
}
