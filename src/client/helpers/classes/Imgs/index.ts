export default class Imgs {
  private static blobUrls = {}

  static get(remoteSrc: string): string {
    return Imgs.blobUrls[remoteSrc]
  }

  static set(remoteSrc: string, blobUrl: string): void {
    Imgs.blobUrls[remoteSrc] = blobUrl
  }

  static remove(remoteSrc: string): void {
    delete Imgs.blobUrls[remoteSrc]
  }
}
