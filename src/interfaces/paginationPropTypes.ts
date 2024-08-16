export interface paginationPropTypes {
  paginationDetails: any;
  capturePageNum: (value: number) => void;
  captureRowPerItems: (value: number) => void;
  values?: string;
  limitOptionsFromProps?: { tite: string; value: number }[] | any;
  limitValue?: number;
}
