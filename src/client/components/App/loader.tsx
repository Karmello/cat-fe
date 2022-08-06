import { useMemo } from 'react'
import { Loader as SemanticLoader } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { useStoreData } from 'client/hooks'

const Loader = () => {
  const { t } = useTranslation()

  const {
    app: { isLoading },
  } = useStoreData()

  return useMemo(() => {
    if (!isLoading) return null
    return (
      <SemanticLoader indeterminate active={true} content={t('app.appLoader.content')} />
    )
  }, [isLoading])
}

export default Loader
