interface arDashboardTypeProps {
  page: string | number;
  limit: string | number;
  order_by: string;
  order_type: string;
  search_string: string;
}

interface QueryParamsProps {
  from_date: string;
  to_date: string;
  search: string;
  order_by: string;
  order_type: string;
  insurance_id: string;
}

interface QueryPreparationProps {
  fromDate: string;
  toDate: string;
  searchValue: string;
  orderBy: string;
  orderType: string;
}
