import { useSelector } from 'react-redux'

import { Store } from 'client/utils'

const useStoreData = () => useSelector((state: Store) => state)

export default useStoreData
