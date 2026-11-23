import { Box, Button } from "@mui/material";
function AdditionNavbar() {
  const items = [
    "🔥 عروض الشتاء",
    "مناشير الحطب",
    "الحراثات الزراعية",
    "مضخات المياه",
    "الإنارة الشتوية",
    "⭐ عروض خاصة",
    "عروض الجمعة البيضاء",
    "لازم تعزل بيتك من المياه ",
    ,
  ];

  return (
    
    <Box
      dir="rtl"
      sx={{
        display: "flex",
        gap: 8.5,
        px: 3,
        py: 1.5,
        backgroundColor:" #c9ced885",
        overflowX: "auto",
        whiteSpace: "nowrap",
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      }}
    >
      {items.map((item) => (
        <Button
          key={item}
          sx={{
            color: "#1d3b4d",
            fontWeight: "bold",
            whiteSpace: "nowrap",
            borderRadius: "25px",
            px: 2,
            "&:hover": {
              backgroundColor: "#877e60",
            },
          }}
        >
          {item}
        </Button>
      ))}
    </Box>
  );
}

export default AdditionNavbar;