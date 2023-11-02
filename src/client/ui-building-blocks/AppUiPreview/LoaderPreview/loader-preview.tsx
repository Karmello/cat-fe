import { AppSegment, AppLoader } from 'client/ui-building-blocks'

import styles from './loader-preview.module.scss'

const LoaderPreview = () => {
  return (
    <>
      <AppSegment headerText="Default" headerMarginBottom="small">
        <AppLoader />
      </AppSegment>
      <AppSegment headerText="Absolutely centered" headerMarginBottom="small">
        <div className={styles.loaderContainer}>
          <AppLoader absolute />
        </div>
      </AppSegment>
    </>
  )
}

export default LoaderPreview
