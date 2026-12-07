import { Box, Paper, Typography } from "@mui/material";

function StatisticsCard({ title, value, icon, color }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "1px solid #E2E8F0",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography sx={{ color: "gray" }}>
          {title}
        </Typography>

        <Box sx={{ color: color }}>
          {icon}
        </Box>
      </Box>

      <Typography
        variant="h4"
        sx={{
          color: "#081D49",
          fontWeight: "bold",
          mt: 2,
        }}
      >
        {value}
      </Typography>
    </Paper>
  );
}

export default StatisticsCard;