import Cropper from 'react-easy-crop'
import { Area } from 'react-easy-crop/types'

import { AVATAR_SIZE } from 'client/utils'
import { TCropper } from './../types'

type Props = {
  cropper: TCropper
  setCropper: (options: TCropper) => void
  setCroppedAreaPixels: (area: Area) => void
}

const CropperSection = ({ cropper, setCropper, setCroppedAreaPixels }: Props) => {
  const onCropChange = ({ x, y }) => setCropper({ ...cropper, crop: { x, y } })
  const onCropComplete = (croppedArea: Area, croppedAreaPixels: Area) =>
    setCroppedAreaPixels(croppedAreaPixels)

  return cropper.image ? (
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
  ) : null
}

export default CropperSection
