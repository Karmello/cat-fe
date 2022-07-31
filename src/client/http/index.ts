// axios instances
export { default as api } from './api'
export { default as bucket } from './aws'

// http requests
export * from './api/requests'
export { default as readFromBucket } from './aws/readFromBucket/readFromBucket'
export { default as uploadToBucket } from './aws/uploadToBucket/uploadToBucket'
