import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'

import { uploadToBucket } from 'client/http/index'
import { getUserAvatarUrl, base64ToFile, Imgs } from 'client/helpers/index'
import { toggleSnackBar } from 'client/store/actions/index'
import { REQUEST_DELAY, AppSnackBarType } from 'utils/index'
import dict from 'dictionary/index'

import { getCroppedImg } from './helpers/index'
import cropperDefaults from './defaults'
import View from './UploadAvatarFormView'

const IMAGE_INPUT_ID = 'imageInput'

type TProps = {
  userId: string
}

let imageInputElem

const UploadAvatarForm = ({ userId }: TProps) => {
  //
  const [cropper, setCropper] = useState(cropperDefaults)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [isLoading, setLoading] = useState<boolean>(false)
  const dispatch = useDispatch()

  useEffect(() => {
    imageInputElem = document.getElementById(IMAGE_INPUT_ID) as HTMLInputElement
  }, [])

  const onOpenClick = () => imageInputElem.click()

  const onClearClick = () => {
    setCropper(cropperDefaults)
    imageInputElem.value = ''
  }

  const onResetClick = () =>
    setCropper({
      ...cropper,
      zoom: cropperDefaults.zoom,
      rotation: cropperDefaults.rotation,
      image: cropper.image,
    })

  const onChoose = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!/(\.jpg|\.jpeg|\.png)$/i.exec(imageInputElem.value)) {
      dispatch(toggleSnackBar(AppSnackBarType.Warning, dict.settingsPage.avatar.messages.warning))
      return
    }
    setLoading(true)
    const fileReader = new FileReader()
    fileReader.onloadend = () => {
      setTimeout(() => {
        setCropper({
          ...cropperDefaults,
          image: fileReader.result as string,
        })
        setLoading(false)
      }, REQUEST_DELAY)
    }
    const target = e.target as HTMLInputElement
    if (target.files[0]) {
      const file = target.files[0]
      fileReader.readAsDataURL(file)
    }
  }

  const onUploadClick = () => {
    setLoading(true)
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
            setLoading(false)
            dispatch(toggleSnackBar(AppSnackBarType.Success, dict.settingsPage.avatar.messages.success))
            imageInputElem.value = ''
          })
          .catch(() => {
            setCropper(cropperDefaults)
            setLoading(false)
            dispatch(toggleSnackBar(AppSnackBarType.Error, dict.settingsPage.avatar.messages.error))
            imageInputElem.value = ''
          })
      })
    }, REQUEST_DELAY)
  }

  return (
    <View
      cropper={cropper}
      setCropper={setCropper}
      setCroppedAreaPixels={setCroppedAreaPixels}
      isLoading={isLoading}
      onChoose={onChoose}
      onOpenClick={onOpenClick}
      onUploadClick={onUploadClick}
      onClearClick={onClearClick}
      onResetClick={onResetClick}
    />
  )
}

export default connect()(UploadAvatarForm)
