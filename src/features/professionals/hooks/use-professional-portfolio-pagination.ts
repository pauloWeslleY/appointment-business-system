import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, useQueryStates } from 'nuqs'

const professionalPortfolioRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/professionals/_pages/$professionalId/',
)

interface ProfessionalPortfolioPage<TItem> {
  items: TItem[]
}

interface UseProfessionalPortfolioPaginationParams<TItem> {
  professionalPortfolioPages: ProfessionalPortfolioPage<TItem>[]
  hasNextProfessionalPortfolioPage: boolean
  isFetchingNextProfessionalPortfolioPage: boolean
  fetchNextProfessionalPortfolioPage: () => Promise<{
    data?: { pages: ProfessionalPortfolioPage<TItem>[] }
  }>
}

export function useProfessionalPortfolioPagination<TItem>({
  professionalPortfolioPages,
  hasNextProfessionalPortfolioPage,
  isFetchingNextProfessionalPortfolioPage,
  fetchNextProfessionalPortfolioPage,
}: UseProfessionalPortfolioPaginationParams<TItem>) {
  const [, setProfessionalPortfolioPaginationSearch] = useQueryStates(
    { page: parseAsInteger },
    { shallow: true },
  )
  const { page: requestedProfessionalPortfolioPage = 1 } =
    professionalPortfolioRoute.useSearch()

  const requestedPageIndex = requestedProfessionalPortfolioPage - 1
  const lastLoadedPageIndex = Math.max(professionalPortfolioPages.length - 1, 0)
  const currentPageIndex = Math.min(requestedPageIndex, lastLoadedPageIndex)

  const currentPageItems =
    professionalPortfolioPages[currentPageIndex]?.items ?? []
  const itemsBeforeCurrentPage = professionalPortfolioPages
    .slice(0, currentPageIndex)
    .reduce(
      (loadedItemsCount, professionalPortfolioPage) =>
        loadedItemsCount + professionalPortfolioPage.items.length,
      0,
    )
  const shownItemsUntilCurrentPage =
    itemsBeforeCurrentPage + currentPageItems.length

  const hasLoadedNextPage = currentPageIndex < lastLoadedPageIndex
  const canGoToPreviousPage = currentPageIndex > 0
  const canGoToNextPage = hasLoadedNextPage || hasNextProfessionalPortfolioPage

  const showPage = (pageIndex: number) => {
    void setProfessionalPortfolioPaginationSearch({ page: pageIndex + 1 })
  }

  const fetchAndShowNextPage = async (nextPageIndex: number) => {
    const nextPageResult = await fetchNextProfessionalPortfolioPage()
    const loadedPagesCount = nextPageResult.data?.pages.length ?? 0
    const hasFetchedNextPage = loadedPagesCount > nextPageIndex

    if (hasFetchedNextPage) {
      showPage(nextPageIndex)
    }
  }

  const goToPreviousPage = () => {
    if (!canGoToPreviousPage) {
      return
    }

    showPage(currentPageIndex - 1)
  }

  const goToNextPage = () => {
    const nextPageIndex = currentPageIndex + 1

    if (hasLoadedNextPage) {
      showPage(nextPageIndex)
      return
    }

    const canFetchNextPage =
      hasNextProfessionalPortfolioPage &&
      !isFetchingNextProfessionalPortfolioPage

    if (!canFetchNextPage) {
      return
    }

    void fetchAndShowNextPage(nextPageIndex)
  }

  return {
    currentPageItems,
    shownItemsUntilCurrentPage,
    canGoToPreviousPage,
    canGoToNextPage,
    goToPreviousPage,
    goToNextPage,
  }
}
