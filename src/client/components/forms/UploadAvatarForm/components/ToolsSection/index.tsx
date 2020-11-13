import React from 'react'
import { Button, Header, Grid } from 'semantic-ui-react'
import { Slider } from 'rsuite'

import dict from './../../dictionary'
import cropperDefaults from './../../defaults'

const ToolsSection = ({ cropper, setCropper, isLoading }) => {
  /* istanbul ignore next */
  const onResetClick = () =>
    setCropper({
      ...cropper,
      zoom: cropperDefaults.zoom,
      rotation: cropperDefaults.rotation,
      image: cropper.image,
    })

  /* istanbul ignore next */
  const onZoomChange = value => setCropper({ ...cropper, zoom: Number(value) })
  /* istanbul ignore next */
  const onRotationChange = value => setCropper({ ...cropper, rotation: Number(value) })

  const { minZoom, maxZoom } = cropperDefaults

  return (
    <Grid stackable centered>
      <Grid.Row verticalAlign="top">
        <Grid.Column>
          <Header as="h5" content={dict.sliders.zoom} />
          <Slider
            value={cropper.zoom}
            min={minZoom}
            max={maxZoom}
            step={0.001}
            tooltip={false}
            disabled={isLoading || !cropper.image}
            onChange={onZoomChange}
          />
        </Grid.Column>
      </Grid.Row>
      <Grid.Row verticalAlign="top">
        <Grid.Column>
          <Header as="h5" content={dict.sliders.rotation} />
          <Slider
            value={cropper.rotation}
            min={0}
            max={360}
            step={0.001}
            tooltip={false}
            disabled={isLoading || !cropper.image}
            onChange={onRotationChange}
          />
        </Grid.Column>
      </Grid.Row>
      <Grid.Row verticalAlign="top">
        <Grid.Column>
          <Button floated="right" disabled={isLoading || !cropper.image} onClick={onResetClick}>
            {dict.buttons.reset}
          </Button>
        </Grid.Column>
      </Grid.Row>
    </Grid>
  )
}

export default ToolsSection
