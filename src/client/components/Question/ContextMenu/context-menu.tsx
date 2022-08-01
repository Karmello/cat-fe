import { ContextMenu as ReusableContextMenu } from 'client/components'
import { useCurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

const ContextMenu = () => {
  const { menuItems, isLoading, isContextMenuLoading, isSubmitting } =
    useCurrentQuestionContext()

  return (
    <ReusableContextMenu
      label={dict.modals.question.header.dropdown.label}
      isDisabled={isLoading || isSubmitting}
      isLoading={isContextMenuLoading}
      items={menuItems}
      style={{ width: 100 }}
    />
  )
}

export default ContextMenu
