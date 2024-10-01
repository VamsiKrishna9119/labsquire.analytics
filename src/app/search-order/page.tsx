import SearchItems from '@/components/TestKits/SearchItems'
import React, { Suspense } from 'react'

function SearchPage() {
  return (
   <Suspense>
    <SearchItems/>
   </Suspense>
  )
}
export default SearchPage
