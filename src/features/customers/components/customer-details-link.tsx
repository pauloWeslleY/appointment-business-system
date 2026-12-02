import { Icon, IconButton } from '@chakra-ui/react'
import { getRouteApi, Link } from '@tanstack/react-router'
import { BookUser } from 'lucide-react'

import { Tooltip } from '@/components/ui/tooltip'

const establishmentDashboardRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug',
)

interface CustomerDetailsLinkProps {
  customerId: string
  customerName: string
}

const CustomerDetailsLink = ({
  customerId,
  customerName,
}: CustomerDetailsLinkProps) => {
  const slug = establishmentDashboardRoute.useParams({
    select: (params) => params.slug,
  })

  return (
    <Tooltip content="Ver detalhes e agendamentos" showArrow>
      <IconButton
        asChild
        size="xs"
        variant="ghost"
        rounded="lg"
        aria-label={`Ver detalhes e agendamentos de ${customerName}`}
      >
        <Link
          to="/dashboard/$slug/customers/$customerId"
          params={{ slug, customerId }}
        >
          <Icon as={BookUser} />
        </Link>
      </IconButton>
    </Tooltip>
  )
}

export default CustomerDetailsLink
