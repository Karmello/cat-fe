import { useTranslation } from 'react-i18next'
import { Header, Segment } from 'client/semantic-imports'
import Slider from 'rsuite/cjs/Slider/Slider'

import cropperDefaults from '../defaults'
import { TCropper } from '../types'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './tools-section.module.scss'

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
      <div>
        <Segment className={styles.zoom}>
          <Header
            as="h5"
            content={t('settingsPage.avatar.sliders.zoom')}
            className={globalStyles.text}
          />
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
        </Segment>
      </div>
      <div>
        <Segment className={styles.rotation}>
          <Header
            as="h5"
            content={t('settingsPage.avatar.sliders.rotation')}
            className={globalStyles.text}
          />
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
        </Segment>
      </div>
    </div>
  )
}

export default ToolsSection
