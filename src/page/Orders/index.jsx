import React from "react";
import { Box } from "@mui/material";
import {Button} from "@mui/material";
import {PieChart} from "@mui/x-charts/PieChart";

export default function Orders() {
  return (
    <Box>
      <PieChart        
        series={[
          {
            innerRadius: 20,
            outerRadius: 100,
            paddingAngle: 3,
            cornerRadius: 0,
            data: [
            {
                id:0,
                value:80,
                label: "T-Shirt",
                color:"#1976d2"
            },
            {
                id:1,
                value:22,
                label: "Jins",
                color:"#7cb342"
            },
            {
                id:2,
                value:20,
                label: "Shoes",
                color:"#4caf50"
            },
            {
                id:3,
                value:30,
                label: "hat",
                color:"#2e7d32"
            }
          ] }
        ]}
        width={300}
        height={300}
      />
        <Button variant="contained" color="secondary" className="w-full h-[300px] transition-[2s]">sf</Button>
    </Box>
  );
}
