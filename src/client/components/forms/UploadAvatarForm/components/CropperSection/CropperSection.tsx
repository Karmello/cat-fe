import React from 'react'
import Cropper from 'react-easy-crop'

import styles from './styles'

const CropperSection = ({ cropper, setCropper, setCroppedAreaPixels }) => {
  //
  const onCropChange = ({ x, y }) => setCropper({ ...cropper, crop: { x, y } })
  const onCropComplete = (croppedArea, croppedAreaPixels) => setCroppedAreaPixels(croppedAreaPixels)

  return cropper.image ? (
    <Cropper
      style={styles}
      onCropChange={onCropChange}
      onCropComplete={onCropComplete}
      {...cropper}
    />
  ) : null
}

export default CropperSection
