import React from 'react'
import { Button, Header, Grid } from 'semantic-ui-react'
import { Slider } from 'rsuite'

import dict from './../../dictionary'
import cropperDefaults from './../../defaults'

const ToolsSection = ({ cropper, setCropper, isLoading }) => {
  //
  const onResetClick = () =>
    setCropper({
      ...cropper,
      zoom: cropperDefaults.zoom,
      rotation: cropperDefaults.rotation,
      image: cropper.image,
    })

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
            onChange={value => setCropper({ ...cropper, zoom: Number(value) })}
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
            onChange={value => setCropper({ ...cropper, rotation: Number(value) })}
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
