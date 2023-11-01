import { ReactNode } from 'react'
import classNames from 'classnames'

import { Loader } from 'client/semantic-imports'

import styles from './app-loader.module.scss'

type AppLoaderProps = {
  children?: ReactNode
  active?: boolean
  absolute?: boolean
}

const AppLoader = (props: AppLoaderProps) => {
  const { children = null, active = true, absolute = false } = props

  if (!active) {
    return children
  }

  return (
    <Loader
      data-testid="app-loader"
      className={classNames(styles.appLoader, absolute && styles.absolute)}
      size="small"
      active
    />
  )
}

export default AppLoader
