import { CSSProperties, FunctionComponent } from 'react'

type PageConfig = {
  path: string
  component: FunctionComponent
  style?: CSSProperties
}

export default PageConfig
