import { useEffect, useState } from 'react'
import { Image as SemanticImage } from 'client/semantic-imports'

import { AVATAR_DISPLAY_SIZE, Size } from 'client/utils'
import { readFromBucket } from 'client/aws'
import { getBlob, setBlob, imgResToBlobUrl } from 'client/services'

type Props = {
  src: string
  size?: keyof typeof Size
  defaultImg?: string
  onClick?: () => void
}

type Style = {
  margin: string
  borderRadius: string
  boxShadow: string
  width: string
  height: string
  cursor: string
}

const BucketImgLoader = ({ src, size, defaultImg, onClick }: Props) => {
  const [blobUrl, setBlobUrl] = useState(null)
  const [isMounted, setIsMounted] = useState<boolean>(true)

  const loadImg = (imgSrc: string) => {
    const img = new Image()
    img.onload = () => setTimeout(() => setBlobUrl(imgSrc), 500)
    img.onerror = () => setBlobUrl(null)
    img.src = imgSrc
  }

  useEffect(() => {
    return () => {
      setIsMounted(false)
    }
  }, [])

  useEffect(() => {
    if (src) {
      const blobToSet = getBlob(src)

      if (blobToSet === undefined) {
        setBlobUrl(null)
        readFromBucket(src).then(
          res => {
            if (isMounted) {
              const url = imgResToBlobUrl(res)
              setBlob(src, url)
              loadImg(url)
            }
          },
          () => {
            isMounted && setBlob(src, null)
          }
        )
      } else {
        setBlobUrl(blobToSet)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, defaultImg])

  const style = {
    borderRadius: '50%',
    ...AVATAR_DISPLAY_SIZE[size],
  } as Style

  if (onClick) style.cursor = 'pointer'

  if (src && blobUrl) {
    style.boxShadow = 'black 0 0 8px 0'
  }

  return src && blobUrl ? (
    <div data-testid="loaded-image" style={style}>
      <SemanticImage
        circular
        src={blobUrl}
        onClick={e => {
          if (onClick) {
            e.stopPropagation()
            onClick()
          }
        }}
        {...AVATAR_DISPLAY_SIZE[size]}
        alt="user-avatar"
      />
    </div>
  ) : (
    <div data-testid="default-image" style={style}>
      <SemanticImage
        circular
        src={defaultImg}
        onClick={e => {
          if (onClick) {
            e.stopPropagation()
            onClick()
          }
        }}
        {...AVATAR_DISPLAY_SIZE[size]}
        alt="avatar-default"
      />
    </div>
  )
}

export default BucketImgLoader
