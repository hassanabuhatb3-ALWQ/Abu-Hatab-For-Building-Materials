import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
} from "@mui/material";

import { useParams, useNavigate } from "react-router-dom";
import useProducts from "../Hooks/useProducts";

function ProductDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { products } = useProducts();

  const product = products.find(
    (product) => String(product.id) === id
  );

  if (!product) {
    return (
      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h5">
          المنتج غير موجود
        </Typography>

        <Button onClick={() => navigate("/products")}>
          العودة للمنتجات
        </Button>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        backgroundColor: "#F2F4F8",
        minHeight: "80vh",
        py: 6,
        direction: "rtl",
      }}
    >
      <Container maxWidth="lg">

        <Paper
          sx={{
            p: 4,
            borderRadius: 3,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 5,
          }}
        >

          <Box
            component="img"
            src={product.image}
            alt={product.name}
            sx={{
              width: "100%",
              height: 350,
              objectFit: "contain",
            }}
          />

          <Box>

            <Typography sx={{ color: "gray", mb: 2 }}>
              {product.category}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                color: "#081D49",
                fontWeight: "bold",
              }}
            >
              {product.name}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                color: "#081D49",
                fontWeight: "bold",
                my: 3,
              }}
            >
              {product.price} JD
            </Typography>

            <Typography
              sx={{
                color: product.stock > 0 ? "green" : "red",
                mb: 3,
              }}
            >
              {product.stock > 0
                ? "متوفر بالمخزون"
                : "غير متوفر حاليًا"}
            </Typography>

            <Button
              variant="outlined"
              onClick={() => navigate("/products")}
              sx={{
                color: "#081D49",
                borderColor: "#081D49",
              }}
            >
              العودة للمنتجات
            </Button>

          </Box>

        </Paper>

      </Container>
    </Box>
  );
}

export default ProductDetails;