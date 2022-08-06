import { ContextMenu as ReusableContextMenu } from 'client/components'
import { useCurrentQuestionContext } from 'client/hooks'
import { useTranslation } from 'react-i18next'

const ContextMenu = () => {
  const { t } = useTranslation()

  const { menuItems, isLoading, isContextMenuLoading, isSubmitting } =
    useCurrentQuestionContext()

  return (
    <ReusableContextMenu
      label={t('question.contextMenu.label')}
      isDisabled={isLoading || isSubmitting}
      isLoading={isContextMenuLoading}
      items={menuItems}
      style={{ width: 120 }}
    />
  )
}

export default ContextMenu
