import React, { useState } from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { FormLayout, CurrentUserAvatar } from 'client/components/index'
import { uploadAvatar } from 'client/http/requests/index'
import useGlobalStyles from 'client/styles'

import { CropperSection, ToolsSection } from './components/index'
import dict from './dictionary'
import cropperDefaults from './defaults'

const IMAGE_INPUT_ID = 'imageInput'

type TProps = {
  userId: string
}

const UploadAvatarForm = ({ userId }: TProps) => {
  //
  const globalClasses = useGlobalStyles()

  const [cropper, setCropper] = useState(cropperDefaults)
  const [isLoading, setLoading] = useState<boolean>(false)

  const onChoose = e => {
    setLoading(true)
    const fileReader = new FileReader()
    fileReader.onloadend = () => {
      setTimeout(() => {
        setCropper({ ...cropperDefaults, image: fileReader.result as any })
        setLoading(false)
      }, 500)
    }
    if (e.target.files[0]) fileReader.readAsDataURL(e.target.files[0])
  }

  const onBrowseClick = () => document.getElementById(IMAGE_INPUT_ID).click()

  const onUpdateClick = () => {
    if (cropper.image) {
      uploadAvatar(userId, cropper.image).then(
        function (data) {
          console.log('Successfully uploaded photo.')
        },
        function (err) {
          console.log('There was an error uploading your photo: ', err)
        }
      )
    }
  }

  return (
    <div>
      <FormLayout title={dict.title} AvatarComponent={<CurrentUserAvatar size="S" />} stretch>
        <div>
          <input
            id={IMAGE_INPUT_ID}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={onChoose}
          />
          <ToolsSection cropper={cropper} setCropper={setCropper} />
          <CropperSection cropper={cropper} setCropper={setCropper} isLoading={isLoading} />
        </div>
        <div>
          <div className={globalClasses.rightAligned}>
            <ButtonGroup variant="contained" color="secondary">
              <Button onClick={onBrowseClick}>{dict.buttons.browse}</Button>
              <Button onClick={onUpdateClick}>{dict.buttons.upload}</Button>
            </ButtonGroup>
          </div>
        </div>
      </FormLayout>
    </div>
  )
}

export default UploadAvatarForm
