import { Card, MenuItem, Select, TextField, Typography } from "@mui/material";
import Pagination from "@mui/material/Pagination";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export const TablePaginationComponent = ({
  capturePageNum,
  captureRowPerItems,
  paginationDetails,
  limitOptionsFromProps,
  limitValue,
}: {
  capturePageNum: (e: any) => void;
  captureRowPerItems: (e: any) => void;
  paginationDetails: any;
  limitOptionsFromProps?: { tite: string; value: number }[] | any;
  limitValue?: number;
}) => {
  const params = useSearchParams();
  const [pageValue, setPageValue] = useState(paginationDetails?.page);
  const [totalPages, setTotalPages] = useState(0);
  const [limitOptions, setLimitOptions] = useState<any>([]);
  const handlePageRowChnage = (event: any) => {
    captureRowPerItems(event?.target?.value);
  };
  const onKeyDownChange = (e: any) => {
    if (e.key == "Enter") {
      if (pageValue <= 0) {
        capturePageNum(1);
      } else if (
        paginationDetails?.total_pages &&
        pageValue >= paginationDetails?.total_pages
      ) {
        capturePageNum(paginationDetails?.total_pages);
      } else if (totalPages && pageValue >= totalPages) {
        capturePageNum(totalPages);
      } else {
        capturePageNum(pageValue);
      }
    }
  };

  useEffect(() => {
    setPageValue(paginationDetails?.page);

    if (paginationDetails?.count && !paginationDetails?.total_pages) {
      const pagesCount = Math.ceil(
        +paginationDetails?.count / +paginationDetails?.limit
      );
      setTotalPages(pagesCount);
    }
  }, [paginationDetails]);

  useEffect(() => {
    setLimitOptions(
      limitOptionsFromProps?.length
        ? limitOptionsFromProps
        : [
            { title: "10/page", value: 10 },
            { title: "25/page", value: 25 },
            { title: "50/page", value: 50 },
            { title: "75/page", value: 75 },
            { title: "100/page", value: 100 },
          ]
    );
  }, []);
  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        padding: "10px",
        position: "sticky",
        bottom: "0",
        left: "0",
        width: "100%",
      }}
    >
      <Typography
        style={{
          fontSize: "14px",
          fontFamily: "'Poppins', sans-serif",
          fontWeight: "400",
          marginTop: "5px",
          marginRight: "1rem",
          whiteSpace: "pre-wrap",
          color: "#606266",
        }}
      >
        Total{" "}
        {paginationDetails?.total
          ? paginationDetails?.total
          : paginationDetails?.count
          ? paginationDetails?.count
          : ""}
      </Typography>
      <Select
        value={
          paginationDetails?.limit ||
          limitValue ||
          (params.get("limit") as string) ||
          25
        }
        onChange={handlePageRowChnage}
        sx={{
          height: "30px !important",
          borderRadius: "3px !important",
          fontSize: "14px",
          padding: "5px 10px",
          border: "none",
          marginTop: "1px",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        {limitOptions.map((item: any, index: number) => (
          <MenuItem
            value={item.value}
            key={index}
            sx={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px" }}
          >
            {item.title}
          </MenuItem>
        ))}
      </Select>
      <Pagination
        shape="rounded"
        sx={{
          "& .MuiButtonBase-root": {
            height: "25px !important",
            minWidth: "25px !important",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "600",
            color: "#303133",
          },
          "& .MuiButtonBase-root:hover": {
            background: "#fff !important",
            color: "#409eff !important",
            fontFamily: "'Poppins', sans-serif !important",
            fontWeight: "500 !important",
            fontSize: "14px !important",
            borderRadius: "50%",
          },
          "& .Mui-selected": {
            background: "#fff !important",
            color: "#409eff",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "500",
            fontSize: "14px",
            borderRadius: "50%",
          },
          "& .Mui-selected:hover": {
            // background: "#e8f3fb !important",
            color: "#fff",
          },
        }}
        page={+paginationDetails?.page ? +paginationDetails?.page : 1}
        count={
          +paginationDetails?.total_pages
            ? +paginationDetails?.total_pages
            : totalPages
            ? totalPages
            : 1
        }
        onChange={(_: any, value: number) => {
          capturePageNum(value);
        }}
      />

      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: "14px",
            fontWeight: "500",
            color: "#606266",
          }}
        >
          Go to
        </Typography>
        <TextField
          inputProps={{ min: 0, style: { textAlign: "center" } }}
          type="number"
          value={pageValue}
          onChange={(e: any) => setPageValue(e.target.value)}
          onKeyDown={onKeyDownChange}
          onWheel={(e: any) => e.target.blur()}
          sx={{
            "& .MuiInputBase-input": {
              padding: "2px",
              width: "40px",
              fontSize: "12px",
              height: "20px",
              textAlign: "center",
            },
          }}
        ></TextField>
      </div>
    </Card>
  );
};
