import HistoryComponent from '@/components/History/HistoryComponent'
import Helmet from '@/components/Helmet'

export default function Index() {

  return (
    <>
      <Helmet title="Request History | Auto API" />
      <HistoryComponent />
    </>
  )
}
