import { useMemo } from 'react'
import { Loader as SemanticLoader } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

type Props = {
  isLoading: boolean
}

const Loader = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  return useMemo(() => {
    if (!isLoading) return null
    return (
      <SemanticLoader
        indeterminate
        active={true}
        content={t('rootPage.loader.content')}
      />
    )
  }, [isLoading, t])
}

export default Loader
