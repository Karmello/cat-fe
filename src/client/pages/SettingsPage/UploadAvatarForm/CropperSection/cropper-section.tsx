import Cropper from 'react-easy-crop'
import { Area } from 'react-easy-crop/types'
import { Button, Segment } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'

import { AVATAR_SIZE } from 'client/utils'
import { TCropper } from './../types'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './cropper-section.module.scss'

import { IMAGE_INPUT_ID } from '../upload-avatar-form'

type Props = {
  cropper: TCropper
  setCropper: (options: TCropper) => void
  setCroppedAreaPixels: (area: Area) => void
  isLoading: boolean
}

const CropperSection = ({
  cropper,
  setCropper,
  setCroppedAreaPixels,
  isLoading,
}: Props) => {
  const { t } = useTranslation()

  const onCropChange = ({ x, y }) => setCropper({ ...cropper, crop: { x, y } })

  const onCropComplete = (croppedArea: Area, croppedAreaPixels: Area) =>
    setCroppedAreaPixels(croppedAreaPixels)

  const onOpenClick = () => {
    document.getElementById(IMAGE_INPUT_ID)?.click()
  }

  return (
    <Segment basic loading={isLoading} className={styles.containerOuter}>
      <div className={styles.containerInner}>
        {cropper.image ? (
          <Cropper
            style={{
              containerStyle: {
                position: 'relative',
                margin: '0 auto',
                width: `${AVATAR_SIZE}px`,
                height: `${AVATAR_SIZE}px`,
              },
            }}
            onCropChange={onCropChange}
            onCropComplete={onCropComplete}
            {...cropper}
          />
        ) : (
          <div style={{ visibility: isLoading ? 'hidden' : 'visible' }}>
            <Button
              onClick={onOpenClick}
              disabled={isLoading}
              className={globalStyles.secondaryBtn}
            >
              {t('settingsPage.buttons.open')}
            </Button>
          </div>
        )}
      </div>
    </Segment>
  )
}

export default CropperSection
