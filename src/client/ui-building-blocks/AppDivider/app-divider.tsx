import classNames from 'classnames'

import { Divider } from 'client/semantic-imports'

import { Size } from '..'

import styles from './app-divider.module.scss'

type AppDividerProps = {
  size?: Size
  border?: boolean
}

const AppDivider = (props: AppDividerProps) => {
  const { size = 'medium', border = false } = props

  const hidden = !border

  return (
    <Divider className={classNames(styles.appDivider, styles[size])} hidden={hidden} />
  )
}

export default AppDivider
