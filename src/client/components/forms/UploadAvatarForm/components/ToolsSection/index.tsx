import React from 'react'
import { Box, Button, Slider, Typography, Grid } from '@material-ui/core'

import dict from './../../dictionary'
import cropperDefaults from './../../defaults'

const ToolsSection = ({ cropper, setCropper }) => {
  //
  const onResetClick = () => setCropper({ ...cropperDefaults, image: cropper.image })

  const { minZoom, maxZoom } = cropperDefaults

  return (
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
        <Grid item>
          <Button disabled={!cropper.image} onClick={onResetClick}>
            {dict.buttons.reset}
          </Button>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ToolsSection
