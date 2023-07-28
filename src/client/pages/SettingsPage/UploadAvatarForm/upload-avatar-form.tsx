import { useEffect, useState, ChangeEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Segment, Grid, Divider } from 'semantic-ui-react'

import { AppMsgType } from 'atw-shared/utils'
import { AVATAR_SIZE, State } from 'client/utils'
import { uploadToBucket } from 'client/aws'
import { toggleSnackBar } from 'client/store/actions'
import { useUrlManager, useAvatarBlobs } from 'client/hooks'

import CropperSection from './CropperSection/cropper-section'
import ToolsSection from './tools-section'
import cropperDefaults from './defaults'
import getCroppedImg from './helpers/getCroppedImg'
import base64ToFile from './helpers/base64ToFile'

import globalStyles from 'src/client/styles/globals.module.scss'

const IMAGE_INPUT_ID = 'imageInput'

type Props = {
  userId: string
}

let imageInputElem

const UploadAvatarForm = ({ userId }: Props) => {
  const [cropper, setCropper] = useState(cropperDefaults)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [isLoading, setLoading] = useState<boolean>(false)

  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { getUserAvatarUrl } = useUrlManager()
  const { remove } = useAvatarBlobs()

  const { AWS_BUCKET_URL, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = useSelector(
    (state: State) => state.environment
  )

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

  const onChoose = (e: ChangeEvent<HTMLInputElement>) => {
    if (!/(\.jpg|\.jpeg|\.png)$/i.exec(imageInputElem.value)) {
      dispatch(
        toggleSnackBar(AppMsgType.Warning, t('settingsPage.avatar.messages.warning'))
      )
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
      }, 250)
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
      const url = getUserAvatarUrl(userId, AWS_BUCKET_URL)
      const file = base64ToFile(cropper.image, 'avatar.png')
      const fileUrl = URL.createObjectURL(file)
      getCroppedImg(fileUrl, croppedAreaPixels, cropper.rotation)
        .then(croppedBase64 => {
          const data = base64ToFile(croppedBase64, 'avatar.png')
          uploadToBucket(url, data, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY)
            .then(() => {
              remove(url)
              setCropper(cropperDefaults)
              setLoading(false)
              dispatch(
                toggleSnackBar(
                  AppMsgType.Success,
                  t('settingsPage.avatar.messages.success')
                )
              )
              imageInputElem.value = ''
            })
            .catch(() => {
              handleError()
            })
        })
        .catch(() => {
          handleError()
        })
    }, 250)
  }

  const handleError = () => {
    setCropper(cropperDefaults)
    setLoading(false)
    dispatch(toggleSnackBar(AppMsgType.Error, t('settingsPage.avatar.messages.error')))
    imageInputElem.value = ''
  }

  const disabled = !cropper.image || isLoading

  return (
    <div
      style={{
        maxWidth: 500,
        margin: '0 auto',
        position: 'relative',
        border: '1px solid white',
      }}
    >
      <input
        id={IMAGE_INPUT_ID}
        type="file"
        accept=".png,.jpg,.jpeg"
        style={{ display: 'none' }}
        onChange={onChoose}
      />
      <Grid stackable centered columns={2}>
        <Grid.Column width={10}>
          <Segment
            basic
            secondary
            loading={isLoading}
            style={{
              width: AVATAR_SIZE + 'px',
              height: AVATAR_SIZE + 'px',
              padding: 0,
              margin: '0 auto',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: AVATAR_SIZE + 'px',
                height: AVATAR_SIZE + 'px',
                margin: '0 auto',
              }}
            >
              {!cropper.image && (
                <div style={{ visibility: isLoading ? 'hidden' : 'visible' }}>
                  <Button color="blue" onClick={onOpenClick} disabled={isLoading} basic>
                    {t('settingsPage.buttons.open')}
                  </Button>
                </div>
              )}
              <CropperSection
                cropper={cropper}
                setCropper={setCropper}
                setCroppedAreaPixels={setCroppedAreaPixels}
              />
            </div>
          </Segment>
        </Grid.Column>
        <Grid.Column width={6}>
          <div style={{ maxWidth: AVATAR_SIZE + 'px', margin: '0 auto' }}>
            <ToolsSection cropper={cropper} setCropper={setCropper} disabled={disabled} />
          </div>
        </Grid.Column>
      </Grid>
      <Divider section />
      <Button
        className={globalStyles.primaryBtn}
        onClick={onUploadClick}
        disabled={disabled}
      >
        {t('settingsPage.buttons.upload')}
      </Button>
      <Button
        className={globalStyles.secondaryBtn}
        onClick={onClearClick}
        disabled={disabled}
      >
        {t('settingsPage.buttons.clear')}
      </Button>
      <Button
        className={globalStyles.secondaryBtn}
        disabled={disabled}
        onClick={onResetClick}
      >
        {t('settingsPage.buttons.reset')}
      </Button>
    </div>
  )
}

export default UploadAvatarForm
