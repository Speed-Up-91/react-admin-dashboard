import React from "react";
import { Box } from "@mui/material";
import { PieChart as MuiPieChart } from "@mui/x-charts";
export default function PieChart() {
  return (
    <Box>
      <MuiPieChart
      className="ml-16"
        series={[
          {
            innerRadius: 20,
            outerRadius: 200,
            paddingAngle: 3,
            cornerRadius: 0,
            data: [
              {
                id: 0,
                value: 80,
                label: "Website Viewed",
                color: "#1976d2",
              },
              {
                id: 1,
                value: 22,
                label: "Products Sells",
                color: "#7cb342",
              },
              {
                id: 2,
                value: 20,
                label: "Canceled Products",
                color: "#4caf50",
              },
              {
                id: 3,
                value: 30,
                label: "Remaining Products",
                color: "#2e7d32",
              },
            ],
          },
        ]}
        width={400}
        height={400}
      />
    </Box>
  );
}
