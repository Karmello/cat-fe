import { useLayoutEffect } from 'react'

import { AppDivider, AppParagraph, AppSegment } from 'client/ui-building-blocks'

import styles from './data-manager.module.scss'

export const DataManager = () => {
  useLayoutEffect(() => {
    document.title = 'CAT [Data Manager]'
  }, [])

  return (
    <div className={styles.dataManager}>
      <AppDivider />
      <AppSegment
        headerProps={{
          text: 'Data Manager',
          iconProps: {
            name: 'DATABASE',
          },
          size: 'large',
          marginBottom: 'small',
        }}
        maxWidth="large"
        centered
      >
        <AppParagraph
          text="A place for managing all application data, especially for handling questions creation process."
          marginBottom="small"
        />
      </AppSegment>
    </div>
  )
}
