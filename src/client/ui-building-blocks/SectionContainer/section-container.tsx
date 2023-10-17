import { ReactNode } from 'react'

import { IconName, AppHeader, AppDivider } from '..'

import styles from './section-container.module.scss'

type Props = {
  text: string
  iconName: IconName
  minHeight?: string
  children: ReactNode
}

const SectionContainer = ({ text, iconName, minHeight, children }: Props) => {
  return (
    <div
      data-testid="section-container"
      className={styles.container}
      style={{ minHeight: minHeight || 'initial !important' }}
    >
      <AppHeader text={text} iconName={iconName} />
      <AppDivider border size="small" />
      <AppDivider />
      {children}
    </div>
  )
}

export default SectionContainer
