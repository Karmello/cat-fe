import { ContextMenu as ReusableContextMenu } from 'client/components'
import { useCurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

const ContextMenu = () => {
  const { isLoading, menuItems } = useCurrentQuestionContext()

  return (
    <ReusableContextMenu
      label={dict.modals.question.header.dropdown.label}
      isDisabled={isLoading}
      isLoading={isLoading}
      items={menuItems}
      style={{ width: 100 }}
    />
  )
}

export default ContextMenu
