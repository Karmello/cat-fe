import React, { useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { ButtonGroup, Button } from '@material-ui/core'

import { FormLayout, UserAvatar } from 'client/components/index'
import { uploadToBucket } from 'client/http/index'
import { getUserAvatarUrl, base64ToFile, Imgs } from 'client/helpers/index'
import { toggleLoading, toggleSnackBar } from 'client/store/actions/index'
import { REQUEST_DELAY, AppSnackBarType } from 'utils/index'
import useGlobalStyles from 'client/styles'

import { CropperSection, ToolsSection } from './components/index'
import { getCroppedImg } from './helpers/index'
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
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [isLoading, setLoading] = useState<boolean>(false)
  const [data, setData] = useState(null)
  const dispatch = useDispatch()

  const onBrowseClick = () => document.getElementById(IMAGE_INPUT_ID).click()

  const onChoose = e => {
    const filepath = (document.getElementById(IMAGE_INPUT_ID) as HTMLInputElement).value
    if (!/(\.jpg|\.jpeg|\.png)$/i.exec(filepath)) {
      dispatch(toggleSnackBar(AppSnackBarType.Warning, dict.msgs.warning))
      return
    }
    setLoading(true)
    const fileReader = new FileReader()
    fileReader.onloadend = () => {
      setTimeout(() => {
        setCropper({ ...cropperDefaults, image: fileReader.result as any })
        setLoading(false)
      }, REQUEST_DELAY)
    }
    if (e.target.files[0]) {
      setData(e.target.files[0])
      fileReader.readAsDataURL(e.target.files[0])
    }
  }

  const onUpdateClick = () => {
    if (data) {
      dispatch(toggleLoading(true))
      setTimeout(() => {
        const url = getUserAvatarUrl(userId)
        const file = base64ToFile(cropper.image, 'avatar.png')
        const fileUrl = URL.createObjectURL(file)
        getCroppedImg(fileUrl, croppedAreaPixels, cropper.rotation).then(croppedBase64 => {
          const data = base64ToFile(croppedBase64, 'avatar.png')
          uploadToBucket(url, data)
            .then(() => {
              Imgs.remove(url)
              setCropper(cropperDefaults)
              dispatch(toggleLoading(false))
              dispatch(toggleSnackBar(AppSnackBarType.Success, dict.msgs.success))
            })
            .catch(() => {
              dispatch(toggleLoading(false))
              dispatch(toggleSnackBar(AppSnackBarType.Error, dict.msgs.error))
            })
        })
      }, REQUEST_DELAY)
    }
  }

  return (
    <div>
      <FormLayout title={dict.title} AvatarComponent={<UserAvatar size="S" />} stretch>
        <div>
          <input
            id={IMAGE_INPUT_ID}
            type="file"
            accept=".png,.jpg,.jpeg"
            style={{ display: 'none' }}
            onChange={onChoose}
          />
          <ToolsSection cropper={cropper} setCropper={setCropper} />
          <CropperSection
            cropper={cropper}
            setCropper={setCropper}
            setCroppedAreaPixels={setCroppedAreaPixels}
            isLoading={isLoading}
          />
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

export default connect()(UploadAvatarForm)
