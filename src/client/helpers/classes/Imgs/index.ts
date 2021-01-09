export default class Imgs {
  //
  private static blobUrls = {}

  static set(remoteSrc: string, blobUrl: string): void {
    Imgs.blobUrls[remoteSrc] = blobUrl
  }

  static get(remoteSrc: string): string {
    return Imgs.blobUrls[remoteSrc]
  }

  static remove(remoteSrc: string): void {
    delete Imgs.blobUrls[remoteSrc]
  }

  static removeAll(): void {
    Imgs.blobUrls = {}
  }
}
