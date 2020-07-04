import React from 'react'
import Cropper from 'react-easy-crop'
import { LinearProgress } from '@material-ui/core'

import styles from './styles'

const CropperSection = ({ cropper, setCropper, isLoading }) => {
  //
  const onCropChange = crop => setCropper({ ...cropper, crop })
  const onZoomChange = zoom => setCropper({ ...cropper, zoom })
  const onRotationChange = rotation => setCropper({ ...cropper, rotation })

  return (
    <>
      <div style={{ visibility: isLoading ? 'visible' : 'hidden' }}>
        <LinearProgress />
      </div>
      {cropper.image && (
        <Cropper
          style={styles}
          onCropChange={onCropChange}
          onZoomChange={onZoomChange}
          onRotationChange={onRotationChange}
          {...cropper}
        />
      )}
    </>
  )
}

export default CropperSection
