export interface OrderEntry {
  id: number;
  orderNo: string;
  creationTime: string;
  mobile: string;
  project: string;
  status: string;
  region: string;
  address: string;
  detailSummary: string;
  source: string;
  workerMobile: string;
  customerName: string;
  customerRemark: string;
  isScalping: string;
  cancelReason: string;
  cancelDetail: string;
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
}