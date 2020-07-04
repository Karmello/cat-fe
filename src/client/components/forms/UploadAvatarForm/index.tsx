import React, { useState, CSSProperties } from 'react'
import Cropper from 'react-easy-crop'

import {
  Box,
  ButtonGroup,
  Button,
  LinearProgress,
  Slider,
  Typography,
  Grid,
} from '@material-ui/core'

import { FormLayout, CurrentUserAvatar } from 'client/components/index'
import useGlobalStyles from 'client/styles'
import dict from './dictionary'

const IMAGE_INPUT_ID = 'imageInput'

const style = {
  containerStyle: {
    position: 'relative',
    width: '100%',
    height: '450px',
  } as CSSProperties,
}

const cropperDefaults = {
  image: '',
  crop: { x: 0, y: 0 },
  //cropSize: { width: 200, height: 200 },
  zoom: 1,
  minZoom: 1,
  maxZoom: 6,
  rotation: 0,
  zoomWithScroll: false,
  aspect: 1,
}

const UploadAvatarForm = () => {
  //
  const globalClasses = useGlobalStyles()

  const [cropper, setCropper] = useState(cropperDefaults)
  const [isLoading, setLoading] = useState<boolean>(false)

  const onCropChange = crop => setCropper({ ...cropper, crop })
  const onZoomChange = zoom => setCropper({ ...cropper, zoom })
  const onRotationChange = rotation => setCropper({ ...cropper, rotation })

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

  const onResetClick = () => {
    ;(document.getElementById(IMAGE_INPUT_ID) as HTMLInputElement).value = null
    setCropper(cropperDefaults)
  }

  const onBrowseClick = () => document.getElementById(IMAGE_INPUT_ID).click()

  const { minZoom, maxZoom } = cropperDefaults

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
          <Box mb={2}>
            <Grid container justify="center" spacing={5}>
              <Grid item>
                <div style={{ width: '150px' }}>
                  <Typography>{dict.sliders.zoom}</Typography>
                  <Slider
                    min={minZoom}
                    max={maxZoom}
                    step={0.0001}
                    value={cropper.zoom}
                    disabled={!cropper.image}
                    onChange={(e, value) => setCropper({ ...cropper, zoom: Number(value) })}
                  />
                </div>
              </Grid>
              <Grid item>
                <div style={{ width: '150px' }}>
                  <Typography>{dict.sliders.rotation}</Typography>
                  <Slider
                    min={0}
                    max={360}
                    step={0.0001}
                    value={cropper.rotation}
                    disabled={!cropper.image}
                    onChange={(e, value) => setCropper({ ...cropper, rotation: Number(value) })}
                  />
                </div>
              </Grid>
            </Grid>
          </Box>
          <div style={{ visibility: isLoading ? 'visible' : 'hidden' }}>
            <LinearProgress />
          </div>
          {cropper.image && (
            <Cropper
              style={style}
              onCropChange={onCropChange}
              onZoomChange={onZoomChange}
              onRotationChange={onRotationChange}
              {...cropper}
            />
          )}
        </div>
        <div>
          <div className={globalClasses.rightAligned}>
            <ButtonGroup variant="contained" color="secondary">
              <Button onClick={onBrowseClick}>{dict.buttons.browse}</Button>
              <Button onClick={onResetClick}>{dict.buttons.reset}</Button>
              <Button>{dict.buttons.upload}</Button>
            </ButtonGroup>
          </div>
        </div>
      </FormLayout>
    </div>
  )
}

export default UploadAvatarForm
