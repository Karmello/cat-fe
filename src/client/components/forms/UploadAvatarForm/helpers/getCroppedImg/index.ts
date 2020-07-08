import { AVATAR_SIZE } from 'utils/index'

const createImage = (url: string): Promise<any> =>
  new Promise((resolve, reject) => {
    const image = new Image()
    image.addEventListener('load', () => resolve(image))
    image.addEventListener('error', error => reject(error))
    image.src = url
  })

export default async (
  imageSrc: string,
  pixelCrop: { width: number; height: number; x: number; y: number },
  rotation: number = 0
) => {
  //
  const image = await createImage(imageSrc)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  const maxSize = Math.max(image.width, image.height)
  const safeArea = 2 * ((maxSize / 2) * Math.sqrt(2))
  canvas.width = safeArea
  canvas.height = safeArea
  ctx.translate(safeArea / 2, safeArea / 2)
  ctx.rotate((rotation * Math.PI) / 180)
  ctx.translate(-safeArea / 2, -safeArea / 2)
  ctx.drawImage(image, safeArea / 2 - image.width * 0.5, safeArea / 2 - image.height * 0.5)
  const data = ctx.getImageData(0, 0, safeArea, safeArea)
  canvas.width = pixelCrop.width
  canvas.height = pixelCrop.height
  ctx.putImageData(
    data,
    0 - safeArea / 2 + image.width * 0.5 - pixelCrop.x,
    0 - safeArea / 2 + image.height * 0.5 - pixelCrop.y
  )

  const image2 = await createImage(canvas.toDataURL('image/png'))
  const canvas2 = document.createElement('canvas')
  const ctx2 = canvas2.getContext('2d')
  canvas2.width = AVATAR_SIZE
  canvas2.height = AVATAR_SIZE
  ctx2.drawImage(image2, 0, 0, AVATAR_SIZE, AVATAR_SIZE)
  const data2 = ctx2.getImageData(0, 0, AVATAR_SIZE, AVATAR_SIZE)
  ctx2.putImageData(data2, 0, 0)
  return canvas2.toDataURL('image/png')
}
