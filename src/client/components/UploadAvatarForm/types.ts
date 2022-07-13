export type TCropper = {
  image: string
  crop: { x: number; y: number }
  cropSize: { width: number; height: number; x: number; y: number }
  zoom: number
  minZoom: number
  maxZoom: number
  rotation: number
  zoomWithScroll: boolean
  aspect: number
  showGrid: boolean
}
