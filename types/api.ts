/** Response shape for the get-menu-security-key endpoint */
export interface MenuSecurityKeyResponse {
  success: boolean;
  securityKeys: string[];
}

/** Generic API envelope used by the Internal Portal backend */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

/** Work Order summary item as returned in the list endpoint */
export interface WorkOrderSummary {
  workOrderId: number;
  woNumber: string;
  status: string;
  priority: string;
}

/** Work Order Information tab payload */
export interface WorkOrderInformation {
  woStatus: string;
  orderType: string;
  otDesc: string;
  priority: string;
  date: string;
  clientDne: number;
  billType: string;
  inputBy: string;
  inputDate: string;
  tptStatus?: string;
  confirmation?: string;
  caller?: string;
}
