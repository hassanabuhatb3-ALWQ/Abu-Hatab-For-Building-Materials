
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Button,
} from "@mui/material";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useNavigate } from "react-router-dom";
import useCart from "../Hooks/useCart";

function ProductCard({ product }) {

  const navigate = useNavigate();

  const { addToCart, cart } = useCart();

  const cartItem = cart.find(
    (item) => item.id === product.id
  );

  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <Card
      sx={{
        borderRadius: 3,
        height: "100%",
        border: "1px solid #E2E8F0",
        boxShadow: 2,
        direction: "rtl",
      }}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.name}
        sx={{
          height: 220,
          objectFit: "contain",
          p: 2,
          boxSizing: "border-box",
        }}
      />

      <CardContent>

        <Typography
          variant="body2"
          sx={{ color: "gray", mb: 1 }}
        >
          {product.category}
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: "#081D49",
            fontWeight: "bold",
          }}
        >
          {product.name}
        </Typography>

        <Typography
          variant="h5"
          sx={{
            color: "#081D49",
            fontWeight: "bold",
            my: 2,
          }}
        >
          {product.price} JD
        </Typography>

        <Box>
          <Typography
            variant="body2"
            sx={{
              color: product.stock > 0 ? "green" : "red",
            }}
          >
            {product.stock > 0
              ? "متوفر بالمخزون"
              : "غير متوفر"}
          </Typography>
        </Box>

        <Button
          variant="contained"
          fullWidth
          onClick={() => navigate(`/products/${product.id}`)}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            fontWeight: "bold",
            mt: 3,
            py: 1.5,
            borderRadius: 2,
          }}
        >
          عرض التفاصيل
        </Button>

        <Button
          variant="contained"
          fullWidth
          disabled={quantity >= product.stock}
          onClick={() => addToCart(product)}
          sx={{
            backgroundColor: "#081D49",
            color: "white",
            fontWeight: "bold",
            mt: 1.5,
            py: 1.5,
            borderRadius: 2,
            gap: 1,
          }}
        >
          <ShoppingCartOutlinedIcon />

          {product.stock <= 0
            ? "غير متوفر"
            : quantity >= product.stock
            ? "تم الوصول للكمية المتاحة"
            : "إضافة للسلة"}
        </Button>

        {quantity > 0 && (
          <Typography
            sx={{
              color: "green",
              textAlign: "center",
              mt: 1,
              fontSize: 13,
            }}
          >
            الكمية في السلة: {quantity}
          </Typography>
        )}

      </CardContent>
    </Card>
  );
}

export default ProductCard;
