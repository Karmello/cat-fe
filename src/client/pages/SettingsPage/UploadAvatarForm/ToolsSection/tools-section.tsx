import { useTranslation } from 'react-i18next'
import Slider from 'rsuite/cjs/Slider/Slider'

import cropperDefaults from '../defaults'
import { TCropper } from '../types'

import styles from './tools-section.module.scss'
import { AppDivider, AppHeader } from 'client/ui-building-blocks'

type Props = {
  cropper: TCropper
  setCropper: (options: TCropper) => void
  disabled: boolean
}

const ToolsSection = ({ cropper, setCropper, disabled }: Props) => {
  const { t } = useTranslation()

  const onZoomChange = value => setCropper({ ...cropper, zoom: Number(value) })
  const onRotationChange = value => setCropper({ ...cropper, rotation: Number(value) })

  const { minZoom, maxZoom } = cropperDefaults

  return (
    <div className={styles.grid}>
      <div className={styles.zoom}>
        <AppHeader text={t('settingsPage.avatar.sliders.zoom')} size="small" />
        <AppDivider size="small" />
        <div className={styles.slider}>
          <Slider
            value={cropper.zoom}
            min={minZoom}
            max={maxZoom}
            step={0.001}
            tooltip={false}
            readOnly={disabled}
            onChange={onZoomChange}
          />
        </div>
      </div>
      <AppDivider />
      <div className={styles.rotation}>
        <AppHeader text={t('settingsPage.avatar.sliders.rotation')} size="small" />
        <AppDivider size="small" />
        <div className={styles.slider}>
          <Slider
            value={cropper.rotation}
            min={0}
            max={360}
            step={0.001}
            tooltip={false}
            readOnly={disabled}
            onChange={onRotationChange}
          />
        </div>
      </div>
    </div>
  )
}

export default ToolsSection
