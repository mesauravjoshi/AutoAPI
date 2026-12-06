import CollectionComponent from '@/components/Collection/CollectionComponent'
import Helmet from '@/components/Helmet'

export default function Index() {

  return (
    <>
      <Helmet title="Collections | Auto API" />
      <CollectionComponent />
    </>
  )
}
