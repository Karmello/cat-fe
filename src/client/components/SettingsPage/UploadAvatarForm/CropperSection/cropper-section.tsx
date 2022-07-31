import React from 'react'
import Cropper from 'react-easy-crop'
import { Area } from 'react-easy-crop/types'

import { TCropper } from './../types'
import styles from './styles'

type Props = {
  cropper: TCropper
  setCropper: (options: TCropper) => void
  setCroppedAreaPixels: (area: Area) => void
}

const CropperSection = ({ cropper, setCropper, setCroppedAreaPixels }: Props) => {
  //
  const onCropChange = ({ x, y }) => setCropper({ ...cropper, crop: { x, y } })
  const onCropComplete = (croppedArea: Area, croppedAreaPixels: Area) =>
    setCroppedAreaPixels(croppedAreaPixels)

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
