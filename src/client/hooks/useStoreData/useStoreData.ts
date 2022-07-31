import { useSelector } from 'react-redux'

import { TStore } from 'client/utils'

const useStoreData = () => useSelector((state: TStore) => state)

export default useStoreData
