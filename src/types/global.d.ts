interface PageParam {
  page?: string | number
  size?: string | number
}

interface UseCustomMoveReturn {
  moveToList: (pageParam?: PageParam) => void
  moveToModify: (tno: number, pageParam?: PageParam) => void
  moveToRead: (tno: number, pageParam?: PageParam) => void
  page: number
  size: number
  refesh: boolean
}

interface PageResponseDTO<T> {
  dtoList: T[]               // Generic array
  pageNumList: number[]      // Array of numbers
  pageRequestDTO : PageRequestDTO | null  // Assuming it's an object or null
  prev: boolean              // Boolean indicating if there is a previous page
  next: boolean              // Boolean indicating if there is a next page
  totalCount: number         // Total count of items
  prevPage: number          // Previous page number
  nextPage: number           // Next page number
  endPage: number          // Total number of pages
  currentPage: number            // Current page number
}

interface ResultModal {
  title:string,
  content: string,
  callbackFn? :   () => void 
}
