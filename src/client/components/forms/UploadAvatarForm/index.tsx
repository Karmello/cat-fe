import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { ButtonGroup, Button } from '@material-ui/core'

import { FormLayout, UserAvatar } from 'client/components/index'
import { uploadToBucket } from 'client/http/index'
import { getUserAvatarUrl, base64ToFile, Imgs } from 'client/helpers/index'
import { toggleLoading, toggleSnackBar } from 'client/store/actions/index'
import { REQUEST_DELAY, AppSnackBarType, TStore } from 'utils/index'
import useGlobalStyles from 'client/styles'

import { CropperSection, ToolsSection } from './components/index'
import { getCroppedImg } from './helpers/index'
import dict from './dictionary'
import cropperDefaults from './defaults'

const IMAGE_INPUT_ID = 'imageInput'

type TProps = {
  isAppLoading: boolean
  userId: string
}

let imageInputElem

const UploadAvatarForm = ({ isAppLoading, userId }: TProps) => {
  //
  const globalClasses = useGlobalStyles()
  const [cropper, setCropper] = useState(cropperDefaults)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [isLoading, setLoading] = useState<boolean>(false)
  const [data, setData] = useState(null)
  const dispatch = useDispatch()

  useEffect(() => {
    imageInputElem = document.getElementById(IMAGE_INPUT_ID) as HTMLInputElement
  }, [])

  const onBrowseClick = () => imageInputElem.click()

  const onChoose = e => {
    if (!/(\.jpg|\.jpeg|\.png)$/i.exec(imageInputElem.value)) {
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
              imageInputElem.value = ''
            })
            .catch(() => {
              dispatch(toggleLoading(false))
              dispatch(toggleSnackBar(AppSnackBarType.Error, dict.msgs.error))
              imageInputElem.value = ''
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
          <div style={{ visibility: isAppLoading ? 'hidden' : 'visible' }}>
            <CropperSection
              cropper={cropper}
              setCropper={setCropper}
              setCroppedAreaPixels={setCroppedAreaPixels}
              isLoading={isLoading}
            />
          </div>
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

export default connect((store: TStore) => ({
  isAppLoading: store.app.isLoading,
}))(UploadAvatarForm)
