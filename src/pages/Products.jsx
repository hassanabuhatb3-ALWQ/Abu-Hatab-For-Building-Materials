
import {
  Box,
  Container,
  Typography,
  Button,
} from "@mui/material";

import { useSearchParams, useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import useProducts from "../Hooks/useProducts";

function Products() {

  const { products } = useProducts();

  const [searchParams] = useSearchParams();

  const navigate = useNavigate();

  const category = searchParams.get("category");

  const search = searchParams.get("search") || "";

  const filteredProducts = products.filter((product) => {

    const matchesCategory =
      !category || product.category === category;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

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
          {search
            ? `نتائج البحث عن: ${search}`
            : category || "منتجاتنا"}
        </Typography>

        <Typography
          sx={{
            color: "gray",
            textAlign: "center",
            mb: 3,
          }}
        >
          تسوق منتجات محلات أبو حطب لمواد البناء
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 2,
            mb: 5,
          }}
        >
          <Button
            variant="contained"
            onClick={() => navigate("/products")}
            sx={{
              bgcolor: "#F4BD24",
              color: "#081D49",
              fontWeight: "bold",
            }}
          >
            جميع المنتجات
          </Button>

          <Button
            variant="outlined"
            onClick={() => navigate("/")}
            sx={{
              color: "#081D49",
              borderColor: "#081D49",
            }}
          >
            العودة للأقسام
          </Button>
        </Box>

        <Typography
          sx={{
            color: "gray",
            mb: 3,
          }}
        >
          عدد المنتجات: {filteredProducts.length}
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
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </Box>

        {filteredProducts.length === 0 && (
          <Typography
            sx={{
              textAlign: "center",
              color: "gray",
              mt: 5,
            }}
          >
            {search
              ? "لا توجد منتجات مطابقة للبحث"
              : "لا توجد منتجات متوفرة حاليًا"}
          </Typography>
        )}

      </Container>
    </Box>
  );
}

export default Products;
