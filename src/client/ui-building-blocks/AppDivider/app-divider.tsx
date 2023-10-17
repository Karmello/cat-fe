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

  switch (size) {
    case 'extra_small':
      return (
        <Divider
          className={styles.appDivider}
          hidden={hidden}
          style={{ margin: '2px 0' }}
        />
      )

    case 'small':
      return (
        <Divider
          className={styles.appDivider}
          hidden={hidden}
          style={{ margin: '5px 0' }}
        />
      )

    case 'medium':
      return <Divider className={styles.appDivider} hidden={hidden} />

    case 'large':
      return (
        <>
          <Divider hidden />
          <Divider className={styles.appDivider} hidden={hidden} />
          <Divider hidden />
        </>
      )

    case 'extra_large':
      return (
        <>
          <Divider hidden />
          <Divider hidden />
          <Divider className={styles.appDivider} hidden={hidden} />
          <Divider hidden />
          <Divider hidden />
        </>
      )

    case 'double_extra_large':
      return (
        <>
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider className={styles.appDivider} section hidden={hidden} />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
        </>
      )

    case 'triple_extra_large':
      return (
        <>
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider className={styles.appDivider} section hidden={hidden} />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
        </>
      )
  }
}

export default AppDivider
