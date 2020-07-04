import React, { useState } from 'react'
import ReactCrop from 'react-image-crop'
import { Button } from '@material-ui/core'

import 'react-image-crop/dist/ReactCrop.css'

const ImageCropper = () => {
  //
  const [crop, setCrop] = useState({
    aspect: 1,
  })

  const [imgSrc, setImgSrc] = useState(null)

  const onChoose = e => {
    const fileReader = new FileReader()
    fileReader.onloadend = () => setImgSrc(fileReader.result)
    fileReader.readAsDataURL(e.target.files[0])
  }

  const onClear = () => setImgSrc(null)

  return (
    <div style={{ backgroundColor: 'lightgreen' }}>
      {imgSrc && <ReactCrop src={imgSrc} crop={crop} onChange={newCrop => setCrop(newCrop)} />}
      <div>
        <input
          id="upload-button"
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={onChoose}
        />
        <Button variant="contained" color="primary" component="span" onClick={onClear}>
          Clear
        </Button>
        <label htmlFor="upload-button">
          <Button variant="contained" color="primary" component="span">
            Upload
          </Button>
        </label>
      </div>
    </div>
  )
}

export default ImageCropper
