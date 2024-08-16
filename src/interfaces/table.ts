import { Dispatch, SetStateAction } from "react";

export interface allTasksDataPageProps {
  isPaginatedData?: boolean;
  paginationDetails: any;
  columns: any;
  data: any[];
  loading: boolean;
  getData: ({
    page,
    limit,
    order_by,
    order_type,
    hospital,
  }: Partial<{
    page: string | number;
    limit: string | number;
    pageSize: string | number;
    order_by: string;
    order_type: string;
    hospital: string;
  }>) => void;
  searchParams?: any;
  setSelectedIds?: Dispatch<SetStateAction<string[]>> | any;
  removeSortingForColumnIds?: string[];
  limitOptionsFromProps?: { title: string; value: number }[];
  enableMultiRowSelectionOrNot?: boolean;
  selectedIds?: string[] | any;
  isClinicalDetails?: boolean;
}
