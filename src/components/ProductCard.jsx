import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

function ProductCard({ product }) {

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
              color: product.stock > 0
                ? "green"
                : "red",
            }}
          >
            {product.stock > 0
              ? "متوفر بالمخزون"
              : "غير متوفر"}
          </Typography>
        </Box>

      </CardContent>

    </Card>
  );
}

export default ProductCard;