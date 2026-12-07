import {
  Box,
  Container,
  Typography,
} from "@mui/material";

import ProductCard from "../components/ProductCard";
import useProducts from "../Hooks/useProducts";

function Products() {

  const { products } = useProducts();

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

        <Typography
          variant="h4"
          sx={{
            color: "#081D49",
            fontWeight: "bold",
            textAlign: "center",
            mb: 2,
          }}
        >
          منتجاتنا
        </Typography>

        <Typography
          sx={{
            color: "gray",
            textAlign: "center",
            mb: 5,
          }}
        >
          تسوق جميع منتجات محلات أبو حطب لمواد البناء
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 3,
          }}
        >

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </Box>

        {products.length === 0 && (
          <Typography
            sx={{
              textAlign: "center",
              color: "gray",
              mt: 5,
            }}
          >
            لا توجد منتجات متوفرة حاليًا
          </Typography>
        )}

      </Container>
    </Box>
  );
}

export default Products;