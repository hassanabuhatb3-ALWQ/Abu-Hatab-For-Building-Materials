
import { Box, Container, Typography, Button } from "@mui/material";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import { useNavigate } from "react-router-dom";

function Offers() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        backgroundColor: "#F2F4F8",
        minHeight: "70vh",
        py: 8,
        direction: "rtl",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center" }}>
          <LocalOfferOutlinedIcon
            sx={{
              fontSize: 65,
              color: "#F4BD24",
            }}
          />

          <Typography
            variant="h4"
            sx={{
              color: "#081D49",
              fontWeight: "bold",
              my: 2,
            }}
          >
            العروض والخصومات
          </Typography>

          <Typography sx={{ color: "gray", mb: 4 }}>
            ترقبوا أحدث عروض محلات أبو حطب لمواد البناء
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/products")}
            sx={{
              backgroundColor: "#081D49",
              color: "white",
              fontWeight: "bold",
              px: 4,
              py: 1.5,
            }}
          >
            تصفح المنتجات
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default Offers;
