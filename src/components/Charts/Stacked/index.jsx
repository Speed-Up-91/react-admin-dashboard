
import React from "react";
import { Box } from "@mui/material";
import { LineChart as Line } from "@mui/x-charts/LineChart";

export default function StackedChart() {
  return (
    <Box>
      <Line
        xAxis={[
          {
            data: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
            scaleType: "point",
          },
        ]}
        series={[
          {
            data: [90, 34, 29, 43, 49, 60, 56],
            label: "Products Sells",
            color: "#7cb342",
            stack: "total",
            area: true,
          },
          {
            data: [10, 34, 67, 98, 5, 40, 19],
            label: "Canceled Products",
            color: "#4caf50",
            stack: "total",
            area: true,
          },
          {
            data: [40, 49, 20, 70, 11, 34, 5],
            label: "Remaining Products",
            color: "#2e7d32",
            stack: "total",
            area: true,
          },
        ]}
        width={800}
        height={400}
        grid={{ horizontal: true }}
      />
    </Box>
  );
}
