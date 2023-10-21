import { ReactNode } from 'react'
import classNames from 'classnames'

import { Loader } from 'client/semantic-imports'

import AppDivider from '../AppDivider/app-divider'

import styles from './app-loader.module.scss'

type AppLoaderProps = {
  children?: ReactNode
  active?: boolean
  centered?: boolean
}

const AppLoader = (props: AppLoaderProps) => {
  const { children = null, active = true, centered = false } = props

  if (!active) {
    return children
  }

  return (
    <>
      <AppDivider size="large" />
      <Loader
        data-testid="app-loader"
        className={classNames(styles.appLoader, centered && styles.centered)}
        size="small"
        active
      />
    </>
  )
}

export default AppLoader
