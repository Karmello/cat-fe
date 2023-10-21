import { ReactNode } from 'react'

import { Placeholder } from 'client/semantic-imports'
import { getLocalLastUserConfig } from 'client/services'
import { DEFAULT_THEME } from 'client/utils'

import styles from './app-place-holder.module.scss'

type AppPlaceHolderProps = {
  children: ReactNode
  loading: boolean
  width?: string
}

const AppPlaceHolder = (props: AppPlaceHolderProps) => {
  const { children, loading = false, width = '100%' } = props

  if (!loading) {
    return children
  }

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <Placeholder
      className={styles.appPlaceHolder}
      style={{ width }}
      fluid
      inverted={currentTheme === 'dark'}
    >
      {children}
    </Placeholder>
  )
}

export default AppPlaceHolder
