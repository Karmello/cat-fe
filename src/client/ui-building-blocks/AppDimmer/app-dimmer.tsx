import { useAppContext } from 'client/hooks'

import styles from './app-dimmer.module.scss'

const AppDimmer = () => {
  const { showAppDimmer } = useAppContext()

  if (!showAppDimmer) {
    return null
  }

  return <div className={styles.appDimmer} />
}

export default AppDimmer
