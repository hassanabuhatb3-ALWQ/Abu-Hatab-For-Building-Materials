import { Box, Typography, Button } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useNavigate } from "react-router-dom";
import useCategories from "../Hooks/useCategories";

const Home = () => {

  const navigate = useNavigate();

  const { categories } = useCategories();

  return (
    <>
      <Box
        dir="rtl"
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          bgcolor: "#081D49",
          color: "white",
          gap: 3,
          p: { xs: 0, md: 0 },
        }}
      >
        <Box sx={{ flex: 1, textAlign: "center" }}>
          <Typography variant="h5" fontWeight="bold">
            أهلاً وسهلاً بكم في
          </Typography>

          <Typography
            variant="h3"
            sx={{
              color: "#F4BD24",
              fontWeight: "bold",
              my: 5,
              fontSize: { xs: 20, md: 35 },
            }}
          >
            محلات أبو حطب لمواد البناء
          </Typography>

          <Typography sx={{ mb: 3 }}>
            كل ما تحتاجه للبناء والصيانة والحرفية في مكان واحد
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/products")}
            sx={{
              bgcolor: "#F4BD24",
              color: "#081D49",
              fontWeight: "bold",
              borderRadius: 5,
              px: 4,
            }}
          >
            تسوق الآن ←
          </Button>
        </Box>

        <Box
          component="img"
          src="ha-hero.png.webp"
          alt="محلات أبو حطب لمواد البناء"
          sx={{
            width: { xs: "100%", md: "70%" },
            borderRadius: 1,
          }}
        />
      </Box>

      <Box
        dir="rtl"
        sx={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 3,
          p: 3,
          bgcolor: "#F4F6FA",
          color: "#081D49",
          textAlign: "center",
        }}
      >
        {[
          "🏷️ أفضل الأسعار والعروض المستمرة",
          "🛡️ ضمان على المنتجات",
          "🎧 خدمة عملاء ودعم فني",
          "🚚 توصيل لجميع المناطق",
          "📦 تشكيلة واسعة ومتنوعة",
        ].map((item) => (
          <Typography key={item} fontWeight="bold">
            {item}
          </Typography>
        ))}
      </Box>

      <Box sx={{ p: { xs: 2, md: 3 }, bgcolor: "white" }}>
        <Box
          dir="rtl"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            mb: 4,
            width: "100%",
          }}
        >
          <Box
            sx={{
              width: { xs: 25, md: 100 },
              height: 4,
              bgcolor: "#F4BD24",
              borderRadius: 5,
            }}
          />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              bgcolor: "#081D49",
              border: "2px solid #F4BD24",
              borderRadius: 5,
              px: { xs: 2, md: 4 },
              py: 1.5,
            }}
          >
            <ShoppingCartOutlinedIcon
              sx={{ color: "#F4BD24", fontSize: 35 }}
            />

            <Typography
              fontWeight="bold"
              sx={{
                color: "white",
                fontSize: { xs: 12, md: 16 },
                whiteSpace: "nowrap",
              }}
            >
              تسوق حسب الأقسام
            </Typography>
          </Box>

          <Box
            sx={{
              width: { xs: 25, md: 100 },
              height: 4,
              bgcolor: "#F4BD24",
              borderRadius: 5,
            }}
          />
        </Box>

        <Box
          dir="rtl"
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(3, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          {categories.map((category) => (
            <Box
              key={category.name}
              onClick={() =>
                navigate(
                  `/products?category=${encodeURIComponent(category.name)}`
                )
              }
              sx={{
                border: "2px solid #F4BD24",
                borderRadius: 3,
                overflow: "hidden",
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 4,
                },
              }}
            >
              <Box
                component="img"
                src={
                  category.image.startsWith("data:")
                    ? category.image
                    : `/categories/${category.image}`
                }
                alt={category.name}
                sx={{
                  width: "100%",
                  height: { xs: 130, md: 190 },
                  objectFit: "cover",
                  display: "block",
                }}
              />

              <Box
                sx={{
                  bgcolor: "#081D49",
                  color: "white",
                  p: 2,
                  minHeight: 75,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <Typography
                  fontWeight="bold"
                  sx={{
                    fontSize: { xs: 13, md: 17 },
                  }}
                >
                  {category.name}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        dir="rtl"
        sx={{
          bgcolor: "#F4F6FA",
          py: { xs: 5, md: 8 },
          px: { xs: 3, md: 7 },
        }}
      >
        <Box sx={{ maxWidth: 1200, mx: "auto" }}>
          <Typography
            sx={{
              color: "#B17C00",
              fontWeight: "bold",
              mb: 1,
            }}
          >
            تعرف علينا أكثر
          </Typography>

          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{ color: "#081D49", mb: 2 }}
          >
            من نحن؟
          </Typography>

          <Box
            sx={{
              width: 85,
              height: 4,
              bgcolor: "#F4BD24",
              borderRadius: 2,
              mb: 4,
            }}
          />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "2fr 1fr",
              },
              gap: 4,
              alignItems: "center",
            }}
          >
            <Box>
              <Typography
                variant="h5"
                fontWeight="bold"
                sx={{ color: "#081D49", mb: 3 }}
              >
                محلات أبو حطب لمواد البناء
              </Typography>

              <Typography
                sx={{
                  color: "#444",
                  lineHeight: 2.3,
                  mb: 2,
                }}
              >
                من قلب مدينة إربد، وعلى مدار ما يقارب 12 عامًا، بنينا اسمًا
                مميزًا في عالم مواد البناء ومستلزماته، وأصبحنا إحدى الوجهات
                التجارية البارزة في منطقة الشمال.
              </Typography>

              <Typography
                sx={{
                  color: "#444",
                  lineHeight: 2.3,
                  mb: 2,
                }}
              >
                نوفر تشكيلة واسعة من مواد البناء والعدد والمعدات ومستلزمات
                التشطيب والصيانة، لتلبية احتياجات منزلك وورشتك وعمارتك ومشروعك
                السكني ومزرعتك.
              </Typography>

              <Typography
                sx={{
                  color: "#444",
                  lineHeight: 2.3,
                  mb: 2,
                }}
              >
                نؤمن أن نجاحنا الحقيقي يبدأ من ثقة زبائننا، لذلك نحرص على توفير
                الخيارات المناسبة والأسعار المنافسة، مع الاهتمام بخدمة العملاء
                والمتابعة وخدمة ما بعد البيع.
              </Typography>

              <Typography
                sx={{
                  color: "#081D49",
                  fontWeight: "bold",
                  mt: 3,
                }}
              >
                ثقتكم رأس مالنا، ورضاكم غايتنا.
              </Typography>
            </Box>

            <Box
              sx={{
                bgcolor: "#081D49",
                borderRadius: 4,
                p: { xs: 3, md: 4 },
                textAlign: "center",
                color: "white",
                border: "2px solid #F4BD24",
              }}
            >
              <Typography
                sx={{
                  color: "#F4BD24",
                  fontSize: { xs: 50, md: 40 },
                  fontWeight: "bold",
                  lineHeight: 1.2,
                }}
              >
                +12
              </Typography>

              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ mb: 3 }}
              >
                عامًا من الثقة والعطاء
              </Typography>

              <Box
                sx={{
                  height: 1,
                  bgcolor: "#ffffff44",
                  mb: 3,
                }}
              />

              <Typography
                variant="h5"
                fontWeight="bold"
                sx={{
                  color: "#F4BD24",
                  mb: 2,
                  lineHeight: 1.8,
                }}
              >
                البيع الكثير
                <br />
                والربح القليل
              </Typography>

              <Typography sx={{ lineHeight: 2 }}>
                مبدأ نعتز به، وعلاقة طويلة الأمد نسعى لبنائها مع كل زبون.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Home;