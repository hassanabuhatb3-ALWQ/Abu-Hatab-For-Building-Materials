
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  IconButton,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import { useNavigate } from "react-router-dom";
import useCart from "../Hooks/useCart";

function Cart() {

  const navigate = useNavigate();

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    totalPrice,
    totalQuantity,
  } = useCart();

  function handleOrder() {

    const orderDetails = cart.map(
      (item, index) =>
        `${index + 1}. ${item.name}
الكمية: ${item.quantity}
سعر القطعة: ${item.price} JD
المجموع: ${(item.price * item.quantity).toFixed(2)} JD`
    ).join("\n\n");

    const message = `السلام عليكم، محلات أبو حطب لمواد البناء

أرغب بطلب المنتجات التالية:

${orderDetails}

عدد القطع: ${totalQuantity}
المجموع الإجمالي: ${totalPrice.toFixed(2)} JD

يرجى تأكيد توفر المنتجات وتفاصيل التوصيل.
شكرًا لكم.`;

    const url = `https://wa.me/962790018160?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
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

        <Typography
          variant="h4"
          sx={{
            color: "#081D49",
            fontWeight: "bold",
            mb: 4,
          }}
        >
          سلة المشتريات
        </Typography>

        {cart.length === 0 ? (

          <Paper
            sx={{
              p: 6,
              textAlign: "center",
              borderRadius: 3,
            }}
          >
            <ShoppingCartOutlinedIcon
              sx={{
                fontSize: 80,
                color: "#F4BD24",
              }}
            />

            <Typography variant="h5" sx={{ my: 3 }}>
              سلة المشتريات فارغة
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/products")}
              sx={{
                backgroundColor: "#081D49",
                color: "white",
              }}
            >
              تصفح المنتجات
            </Button>
          </Paper>

        ) : (

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "2fr 1fr",
              },
              gap: 3,
              alignItems: "start",
            }}
          >

            <Box>

              {cart.map((item) => (

                <Paper
                  key={item.id}
                  sx={{
                    p: 3,
                    mb: 2,
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 3,
                  }}
                >

                  <Box
                    component="img"
                    src={item.image}
                    alt={item.name}
                    sx={{
                      width: 100,
                      height: 100,
                      objectFit: "contain",
                    }}
                  />

                  <Box sx={{ flex: 1 }}>

                    <Typography
                      variant="h6"
                      sx={{
                        color: "#081D49",
                        fontWeight: "bold",
                      }}
                    >
                      {item.name}
                    </Typography>

                    <Typography sx={{ color: "gray" }}>
                      {item.category}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#081D49",
                        fontWeight: "bold",
                        mt: 1,
                      }}
                    >
                      {item.price} JD
                    </Typography>

                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      border: "1px solid #E2E8F0",
                      borderRadius: 2,
                    }}
                  >

                    <IconButton
                      aria-label="تقليل الكمية"
                      onClick={() => decreaseQuantity(item.id)}
                      disabled={item.quantity <= 1}
                    >
                      <RemoveIcon />
                    </IconButton>

                    <Typography sx={{ fontWeight: "bold" }}>
                      {item.quantity}
                    </Typography>

                    <IconButton
                      aria-label="زيادة الكمية"
                      onClick={() => increaseQuantity(item.id)}
                      disabled={item.quantity >= item.stock}
                    >
                      <AddIcon />
                    </IconButton>

                  </Box>

                  <Typography
                    sx={{
                      color: "#081D49",
                      fontWeight: "bold",
                    }}
                  >
                    {(item.price * item.quantity).toFixed(2)} JD
                  </Typography>

                  <IconButton
                    aria-label="حذف المنتج"
                    onClick={() => removeFromCart(item.id)}
                    sx={{ color: "#DC2626" }}
                  >
                    <DeleteIcon />
                  </IconButton>

                </Paper>

              ))}

              <Button
                variant="outlined"
                onClick={clearCart}
                sx={{
                  color: "#DC2626",
                  borderColor: "#DC2626",
                }}
              >
                تفريغ السلة
              </Button>

            </Box>

            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
              }}
            >

              <Typography
                variant="h5"
                sx={{
                  color: "#081D49",
                  fontWeight: "bold",
                  mb: 3,
                }}
              >
                ملخص الطلب
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 3,
                }}
              >
                <Typography>عدد القطع</Typography>
                <Typography>{totalQuantity}</Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderTop: "1px solid #E2E8F0",
                  pt: 3,
                  mb: 3,
                }}
              >

                <Typography sx={{ fontWeight: "bold" }}>
                  المجموع الإجمالي
                </Typography>

                <Typography
                  sx={{
                    color: "#081D49",
                    fontWeight: "bold",
                  }}
                >
                  {totalPrice.toFixed(2)} JD
                </Typography>

              </Box>

              <Button
                variant="contained"
                fullWidth
                onClick={handleOrder}
                sx={{
                  backgroundColor: "#15803D",
                  color: "white",
                  fontWeight: "bold",
                  py: 1.5,
                  gap: 1,
                  "&:hover": {
                    backgroundColor: "#166534",
                  },
                }}
              >
                <WhatsAppIcon />
                تحضير الطلب عبر واتساب
              </Button>

              <Typography
                sx={{
                  color: "gray",
                  fontSize: 12,
                  textAlign: "center",
                  mt: 2,
                }}
              >
                يتم تأكيد الطلب وتكاليف التوصيل عبر واتساب
              </Typography>

              <Button
                fullWidth
                onClick={() => navigate("/products")}
                sx={{
                  color: "#081D49",
                  mt: 2,
                }}
              >
                متابعة التسوق
              </Button>

            </Paper>

          </Box>

        )}

      </Container>
    </Box>
  );
}

export default Cart;
