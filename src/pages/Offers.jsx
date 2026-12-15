import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
} from "@mui/material";

import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import useOffers from "../Hooks/useOffers";

function Offers() {
  const { offers } = useOffers();

  function handleOrder(offer) {
    const message = `مرحبا، بدي أطلب العرض التالي:
${offer.name}
السعر: ${offer.newPrice} دينار`;

    window.open(
      `https://wa.me/962790018160?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <Box
      dir="rtl"
      sx={{
        backgroundColor: "#F2F4F8",
        minHeight: "70vh",
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <LocalOfferIcon
            sx={{ fontSize: 50, color: "#B68B00" }}
          />

          <Typography
            variant="h4"
            sx={{
              color: "#081D49",
              fontWeight: "bold",
              mt: 2,
            }}
          >
            العروض والخصومات
          </Typography>

          <Typography sx={{ color: "gray", mt: 2 }}>
            تسوق أحدث عروض محلات أبو حطب لمواد البناء
          </Typography>
        </Box>

        {offers.length === 0 ? (
          <Typography
            sx={{
              textAlign: "center",
              color: "gray",
              py: 6,
            }}
          >
            ترقبوا عروضنا الجديدة قريبًا
          </Typography>
        ) : (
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
            {offers.map((offer) => {
              const discount = Math.round(
                ((offer.oldPrice - offer.newPrice) /
                  offer.oldPrice) *
                  100
              );

              return (
                <Card
                  key={offer.id}
                  sx={{
                    position: "relative",
                    borderRadius: 3,
                    border: "1px solid #E2E8F0",
                    boxShadow: "none",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Chip
                    label={`خصم ${discount}%`}
                    color="error"
                    sx={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      fontWeight: "bold",
                    }}
                  />

                  <CardMedia
                    component="img"
                    image={offer.image}
                    alt={offer.name}
                    sx={{
                      height: 230,
                      objectFit: "contain",
                      p: 2,
                    }}
                  />

                  <CardContent sx={{ flex: 1 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "#081D49",
                        fontWeight: "bold",
                      }}
                    >
                      {offer.name}
                    </Typography>

                    <Typography
                      sx={{
                        color: "gray",
                        textDecoration: "line-through",
                        mt: 2,
                      }}
                    >
                      {offer.oldPrice.toFixed(2)} JD
                    </Typography>

                    <Typography
                      variant="h5"
                      sx={{
                        color: "#15803D",
                        fontWeight: "bold",
                        mt: 1,
                      }}
                    >
                      {offer.newPrice.toFixed(2)} JD
                    </Typography>
                  </CardContent>

                  <Box sx={{ p: 2 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<WhatsAppIcon />}
                      onClick={() => handleOrder(offer)}
                      sx={{
                        backgroundColor: "#081D49",
                        fontWeight: "bold",
                        borderRadius: 2,
                        gap: 1,
                        py: 1.2,
                      }}
                    >
                      اطلب العرض الآن
                    </Button>
                  </Box>
                </Card>
              );
            })}
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default Offers;