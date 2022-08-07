let blobUrls = {}

const useAvatarBlobs = () => {
  const set = (remoteSrc: string, blobUrl: string): void => {
    blobUrls[remoteSrc] = blobUrl
  }

  const get = (remoteSrc: string): string => {
    return blobUrls[remoteSrc]
  }

  const remove = (remoteSrc: string): void => {
    delete blobUrls[remoteSrc]
  }

  const removeAll = (): void => {
    blobUrls = {}
  }

  return {
    set,
    get,
    remove,
    removeAll,
  }
}

export default useAvatarBlobs
