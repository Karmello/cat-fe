import { useTranslation } from 'react-i18next'
import { Header, Segment, Grid } from 'semantic-ui-react'
import { Slider } from 'rsuite'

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
    <Grid centered columns={1}>
      <Grid.Column width={16}>
        <Grid.Row>
          <Segment className={styles.zoomContainer}>
            <Header
              as="h5"
              content={t('settingsPage.avatar.sliders.zoom')}
              className={globalStyles.text}
            />
            <div className={styles.sliderContainer}>
              <Slider
                value={cropper.zoom}
                min={minZoom}
                max={maxZoom}
                step={0.001}
                tooltip={false}
                disabled={disabled}
                onChange={onZoomChange}
              />
            </div>
          </Segment>
        </Grid.Row>
        <Grid.Row>
          <Segment className={styles.rotationContainer}>
            <Header
              as="h5"
              content={t('settingsPage.avatar.sliders.rotation')}
              className={globalStyles.text}
            />
            <div className={styles.sliderContainer}>
              <Slider
                value={cropper.rotation}
                min={0}
                max={360}
                step={0.001}
                tooltip={false}
                disabled={disabled}
                onChange={onRotationChange}
              />
            </div>
          </Segment>
        </Grid.Row>
      </Grid.Column>
    </Grid>
  )
}

export default ToolsSection
