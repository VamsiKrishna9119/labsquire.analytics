import ViewOrder from '@/components/TestKits/ViewOrder'
import React, { Suspense } from 'react'

const ViewPage = () => {
  return (
    <Suspense>
      <ViewOrder/>
     </Suspense>
  )
}

export default ViewPage
