import { useParams } from 'react-router-dom'
import PageIntro from '../components/common/PageIntro'

export default function ProductDetails() {
  const { id } = useParams()

  return (
    <PageIntro
      title="Product details"
      description={`Details for product ${id} will appear here.`}
    />
  )
}
