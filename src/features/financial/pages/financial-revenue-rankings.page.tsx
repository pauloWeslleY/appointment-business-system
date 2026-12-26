import { Stack } from '@chakra-ui/react'

import FinancialRevenueByProfessionalRanking from '../components/financial-revenue-by-professional-ranking'
import FinancialRevenueByServiceRanking from '../components/financial-revenue-by-service-ranking'

const FinancialRevenueRankingsPage = () => {
  return (
    <Stack gap="4">
      <FinancialRevenueByServiceRanking />
      <FinancialRevenueByProfessionalRanking />
    </Stack>
  )
}

export default FinancialRevenueRankingsPage
