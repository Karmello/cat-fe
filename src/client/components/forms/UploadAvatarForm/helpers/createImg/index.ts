export default (url: string): Promise<any> =>
  new Promise((resolve, reject) => {
    const image = new Image()
    /* istanbul ignore next */
    image.addEventListener('load', () => resolve(image))
    /* istanbul ignore next */
    image.addEventListener('error', error => reject(error))
    image.src = url
  })
