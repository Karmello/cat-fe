import { useMemo, CSSProperties } from 'react'

import { AppHeader, Pointing } from 'client/ui-building-blocks'

import styles from './app-context-menu.module.scss'
import './app-context-menu.scss'

type Props = {
  label?: string
  items: {
    label: string
    onClick: () => void
    hide?: boolean
    disabled?: boolean
  }[]
  isLoading?: boolean
  isDisabled?: boolean
  style?: CSSProperties
  pointing?: Pointing
}

const AppContextMenu = ({
  label,
  items,
  isLoading = false,
  isDisabled = false,
  style = {},
  pointing = 'top left',
}: Props) => {
  return useMemo(() => {
    const disabled =
      isLoading || isDisabled || !items.length || !items.some(item => !item.hide)

    return <div className="appContextMenu">null</div>
  }, [items, isLoading, isDisabled, label, pointing, style])
}

export default AppContextMenu
