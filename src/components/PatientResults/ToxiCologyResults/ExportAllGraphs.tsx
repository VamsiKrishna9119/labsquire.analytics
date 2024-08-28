import { capitalizeAndRemoveUnderscore } from "@/lib/helpers/apiHelpers";
import datePipe from "@/lib/Pipes/datePipe";
import { momentWithTimezone } from "@/lib/Pipes/timeFormat";
import { Button, Dialog } from "@mui/material";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import Image from "next/image";
import { useState } from "react";
const ExportAllGraphs = ({
  toxicologyResults,
  printDialogOpen,
  setPrintDialogOpen,
  patientsData,
}: any) => {
  const [printRender, setPrintRender] = useState(false);

  const getGraphValuesDataInnerTable = (graphData: any) => {
    let results = JSON.parse(JSON.stringify(graphData.results));
    const resultArrayWithDates = Object.entries(results).map(
      ([date, entry]: any) => {
        graphData.upper_limit = +graphData.upper_limit;
        graphData.cutoff = +graphData.cutoff;
        graphData.lower_limit = +graphData.lower_limit;
        let max = graphData.upper_limit;
        let color = "green";
        if (entry.result !== 0) {
          if (max >= entry.result && graphData.cutoff < entry.result) {
            let units = graphData.cutoff;
            let gap = max - graphData.cutoff;
            let singleUnit = gap / units;
            entry.result = entry.result / singleUnit + graphData.cutoff;
            color = "red";
          } else if (max < entry.result) {
            entry.result =
              graphData.cutoff * 2 +
              (graphData.cutoff - graphData.lower_limit) / 2;
            color = "red";
          } else if (entry.result < graphData.lower_limit) {
            color = "red";
          }
        } else {
          color = "none";
          entry.result = null;
        }
        return { date, result: entry.result, color };
      }
    );
    return resultArrayWithDates;
  };
  const getGraphOptions = (graphData: any) => {
    let options = {
      title: {
        text: capitalizeAndRemoveUnderscore(graphData?.category),
      },
      yAxis: {
        title: {
          text: `Reference Range ${graphData?.units}`,
        },
        tickPositions: [
          0,
          +graphData?.lower_limit,
          +graphData?.cutoff,
          +graphData?.cutoff * 2 + (graphData?.cutoff - graphData?.lower_limit),
        ],
        plotLines: [
          {
            value: +graphData?.lower_limit,
            color: "red",
            dashStyle: "line",
            width: 2,
            label: {
              align:
                +graphData?.lower_limit == +graphData?.cutoff
                  ? "right"
                  : "left",
              text: `Lower Limit (${graphData?.lower_limit} ${
                graphData?.units ? graphData?.units : ""
              })`,
            },
          },
          {
            value: +graphData?.cutoff,
            color: "green",
            dashStyle: "shortdash",
            width: 2,
            label: {
              text: `Cut Off (${graphData?.cutoff} ${
                graphData?.units ? graphData?.units : ""
              })`,
            },
          },
          {
            value: +graphData?.cutoff * 2,
            color: "red",
            dashStyle: "line",
            width: 2,
            label: {
              text: `Upper Limit (${graphData?.upper_limit} ${
                graphData?.units ? graphData?.units : ""
              })`,
            },
          },
        ],
      },
      xAxis: {
        categories: Object?.keys(graphData?.results)?.map((item: any) =>
          momentWithTimezone(item)
        ),
      },
      series: [
        {
          name: capitalizeAndRemoveUnderscore(graphData?.category),
          data: getGraphValuesDataInnerTable(graphData)?.map((item) => ({
            y: item.result,
            color: item.color,
            marker: {
              symbol: "triangle",
            },
          })),
          marker: {
            symbol: "triangle",
          },
          dataLabels: {
            enabled: true,
            formatter: function (
              this: Highcharts.TooltipFormatterContextObject | any
            ): string {
              let dates: any = { ...Object.keys(graphData.results) };
              return (
                this.point.category +
                  "<b>" +
                  " :" +
                  graphData.results[dates[this.point.index]]?.result +
                  " " +
                  graphData?.units || "" + "</b>"
              );
            },
          },
        },
      ],
      legend: {
        enabled: true,
      },
      tooltip: {
        enabled: false,
      },
    };
    return options;
  };
  return (
    <Dialog open={printDialogOpen} fullScreen>
      <>
        {printRender == false ? (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: "0.5rem",
            }}
          >
            <Button
              onClick={() => {
                setPrintRender(true);
                setTimeout(() => {
                  setPrintRender(false);
                  window.print();
                }, 100);
              }}
              variant="contained"
            >
              print
            </Button>
            <Button
              onClick={() => setPrintDialogOpen(false)}
              variant="outlined"
            >
              close
            </Button>
          </div>
        ) : (
          ""
        )}
        <div id="toxicologyResults" className="patientResultstsDashboard">
          <div className="subNavBar">
            <div style={{ display: "flex" }}>
              <div className="SubNavPointsBlock">
                <div className="eachBlocks">
                  <Image alt="" src="/card.svg" height={16} width={16} />
                  <div className="namesData">
                    <label className="label">Patient ID</label>
                    <p
                      className="value"
                      style={{ textTransform: "capitalize" }}
                    >
                      {patientsData?.patient_id
                        ? patientsData?.patient_id.toUpperCase()
                        : "--"}
                    </p>
                  </div>
                </div>
                <div className="eachBlocks">
                  <Image
                    alt=""
                    src="/vector-patient.svg"
                    height={12}
                    width={12}
                  />
                  <div className="namesData">
                    <label className="label">First Name</label>
                    <p className="value">
                      {patientsData?.first_name
                        ? patientsData?.first_name
                        : "--"}
                    </p>
                  </div>
                </div>
                <div className="eachBlocks">
                  <Image
                    alt=""
                    src="/vector-patient.svg"
                    height={12}
                    width={12}
                  />
                  <div className="namesData">
                    <label className="label">Last Name</label>
                    <p className="value">
                      {patientsData?.last_name ? patientsData?.last_name : "--"}
                    </p>
                  </div>
                </div>
                <div className="eachBlocks">
                  <Image alt="" src="/Group.svg" height={16} width={16} />
                  <div className="namesData">
                    <label className="label">Gender</label>
                    <p className="value">
                      {patientsData?.gender ? patientsData?.gender : "--"}
                    </p>
                  </div>
                </div>
                <div className="eachBlocks b-right">
                  <Image alt="" src="/calendar.svg" height={13} width={13} />
                  <div className="namesData">
                    <label className="label">Date of Birth</label>
                    <p className="value">
                      {patientsData?.dob
                        ? datePipe(patientsData?.dob, "MM-DD-YYYY")
                        : "--"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {toxicologyResults?.tableRows?.map((item: any, index: number) => {
            if (item?.nodata == false) {
              return (
                <div className="hightChartsGraph lineGraph" key={index}>
                  <HighchartsReact
                    highcharts={Highcharts}
                    options={getGraphOptions(item)}
                  />
                </div>
              );
            }
          })}
        </div>
      </>
    </Dialog>
  );
};
export default ExportAllGraphs;
