import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Image as SemanticImage } from 'semantic-ui-react'

import { AVATAR_DISPLAY_SIZE, State } from 'client/utils'
import { readFromBucket } from 'client/aws'
import { useAvatarBlobs, useUrlManager } from 'client/hooks'

type Props = {
  src: string
  size?: 'S' | 'M' | 'L'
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
  const { get, set } = useAvatarBlobs()
  const { imgResToBlobUrl } = useUrlManager()
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = useSelector(
    (state: State) => state.environment
  )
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
      const blobToSet = get(src)
      if (blobToSet === undefined) {
        setBlobUrl(null)
        readFromBucket(src, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY).then(
          res => {
            if (isMounted) {
              const url = imgResToBlobUrl(res)
              set(src, url)
              loadImg(url)
            }
          },
          () => {
            isMounted && set(src, null)
          }
        )
      } else {
        setBlobUrl(blobToSet)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, defaultImg])

  const style = {
    margin: '0 auto',
    borderRadius: '50%',
    ...AVATAR_DISPLAY_SIZE[size],
  } as Style

  if (onClick) style.cursor = 'pointer'

  if (src && blobUrl) {
    style.boxShadow = 'black 0 0 8px 0'
  }

  return src && blobUrl ? (
    <div style={style}>
      <SemanticImage
        circular
        src={blobUrl}
        onClick={e => {
          if (onClick) {
            e.stopPropagation()
            onClick()
          }
        }}
        // style={{ boxShadow: 'var(--bg-inverted) 5px 5px 10px !important' }}
      />
    </div>
  ) : (
    <div style={style}>
      <SemanticImage
        circular
        src={defaultImg}
        onClick={e => {
          if (onClick) {
            e.stopPropagation()
            onClick()
          }
        }}
        // style={{ boxshadow: 'var(--bg-inverted) 5px 5px 10px !important' }}
      />
    </div>
  )
}

export default BucketImgLoader
