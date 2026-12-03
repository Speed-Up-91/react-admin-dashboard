
import React from "react";
import { Box } from "@mui/material";
import { LineChart as Line } from "@mui/x-charts/LineChart";

export default function FinancialChart() {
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
            data: [20, 45, 30, 70, 55, 60, 10],
            label: "Website Viewed",
            color: "#1976d2",
            curve: "natural",
          },
          {
            data: [90, 34, 29, 43, 49, 60, 56],
            label: "Products Sells",
            color: "#7cb342",
            curve: "natural",
          },
          {
            data: [10, 34, 67, 98, 5, 40, 19],
            label: "Canceled Products",
            color: "#4caf50",
            curve: "natural",
          },
          {
            data: [40, 49, 20, 70, 11, 34, 5],
            label: "Remaining Products",
            color: "#2e7d32",
            curve: "natural",
          },
        ]}
        width={800}
        height={400}
        grid={{ horizontal: true }}
      />
    </Box>
  );
}
