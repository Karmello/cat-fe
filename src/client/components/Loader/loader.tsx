import { useMemo } from 'react'
import { Loader as SemanticLoader } from 'semantic-ui-react'

import styles from './loader.module.scss'

type Props = {
  isLoading: boolean
  text?: string
}

const Loader = ({ isLoading, text = '' }: Props) => {
  return useMemo(() => {
    if (!isLoading) return null

    return <SemanticLoader className={styles.loader} active={true} content={text} />
  }, [isLoading, text])
}

export default Loader
