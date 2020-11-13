/* istanbul ignore file */

// axios instances
export { default as api } from './api/index'
export { default as bucket } from './aws/index'

// http requests
export * from './api/requests/index'
export { default as readFromBucket } from './aws/readFromBucket/index'
export { default as uploadToBucket } from './aws/uploadToBucket/index'
