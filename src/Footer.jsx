import { Box, Typography, Button, Link } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

const Footer = () => {
  const gold = "#F4BD24";
  const white = "#FFFFFF";
  const muted = "#B9C5D8";

  const footerLinks = [
    {
      title: "تصفح المتجر",
      links: [
        { name: "الرئيسية", href: "/" },
        { name: "جميع المنتجات", href: "/products" },
        { name: "الأقسام", href: "/#categories" },
      ],
    },
    {
      title: "أقسامنا",
      links: [
        { name: "العدد الصناعية", href: "/#categories" },
        { name: "الكهرباء والإنارة", href: "/#categories" },
        { name: "السباكة والأدوات الصحية", href: "/#categories" },
        { name: "المعدات الزراعية", href: "/#categories" },
      ],
    },
    {
      title: "معلومات",
      links: [{ name: "من نحن", href: "/#about" }],
    },
    {
      title: "خدمة العملاء",
      links: [
        {
          name: "الاستفسارات والطلبات",
          href: "https://wa.me/message/QUT3CYOKQGZJM1",
        },
        {
          name: "اتصل بنا",
          href: "tel:0790018160",
        },
        {
          name: "موقع المحل",
          href: "https://maps.app.goo.gl/7aYEeyEdXvNoa6p36?g_st=ic",
        },
      ],
    },
  ];

  const socialLinks = [
    {
      icon: <FacebookIcon />,
      href: "https://www.facebook.com/share/1FeUHnrQ2W/?mibextid=wwXIfr",
      label: "Facebook",
    },
    {
      icon: <InstagramIcon />,
      href: "https://www.instagram.com/abuhatab_tools?gwpx=MTJnYXMwOHhjeW5iaA==",
      label: "Instagram",
    },
    {
      icon: <WhatsAppIcon />,
      href: "https://wa.me/message/QUT3CYOKQGZJM1",
      label: "WhatsApp",
    },
  ];

  return (
    <Box
      component="footer"
      dir="rtl"
      sx={{
        bgcolor: "#081D49",
        color: white,
        borderTop: `4px solid ${gold}`,
        px: { xs: 3, md: 7 },
        pt: 6,
        pb: 3,
      }}
    >
      <Box sx={{ maxWidth: 1250, mx: "auto" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
            gap: 5,
            pb: 5,
          }}
        >
          <Box>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ color: gold, mb: 2 }}
            >
              عندك استفسار؟
            </Typography>

            <Typography
              sx={{
                color: muted,
                lineHeight: 2,
                mb: 2,
              }}
            >
              للاستفسار عن المنتجات والأسعار وتفاصيل الطلبات، تواصل معنا مباشرة
              عبر واتساب.
            </Typography>

            <Button
              variant="contained"
              startIcon={<WhatsAppIcon />}
              href="https://wa.me/message/QUT3CYOKQGZJM1"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                bgcolor: gold,
                color: "#081D49",
                fontWeight: "bold",
                px: 3,
                "&:hover": {
                  bgcolor: "#E5AD16",
                },
              }}
            >
              راسلنا الآن
            </Button>
          </Box>

          <Box>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ color: gold, mb: 2 }}
            >
              تابع جديدنا
            </Typography>

            <Typography
              sx={{
                color: muted,
                lineHeight: 2,
                mb: 3,
              }}
            >
              تابع صفحاتنا للتعرف على أحدث المنتجات والعروض والإعلانات.
            </Typography>

            <Box sx={{ display: "flex", gap: 1.5 }}>
              {socialLinks.map((social) => (
                <Box
                  key={social.label}
                  component="a"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  sx={{
                    width: 42,
                    height: 42,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "#183563",
                    color: white,
                    borderRadius: "50%",
                    transition: "0.3s",
                    "&:hover": {
                      bgcolor: gold,
                      color: "#081D49",
                      transform: "translateY(-4px)",
                    },
                  }}
                >
                  {social.icon}
                </Box>
              ))}
            </Box>
          </Box>

          <Box>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ color: gold, mb: 2 }}
            >
              زورونا أو اتصلوا بنا
            </Typography>

            <Box
              component="a"
              href="tel:0790018160"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                color: white,
                textDecoration: "none",
                mb: 3,
                "&:hover": { color: gold },
              }}
            >
              <PhoneOutlinedIcon sx={{ color: gold }} />
              <Typography>0790018160</Typography>
            </Box>

            <Box
              component="a"
              href="https://maps.app.goo.gl/7aYEeyEdXvNoa6p36?g_st=ic"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                color: white,
                textDecoration: "none",
                "&:hover": { color: gold },
              }}
            >
              <LocationOnOutlinedIcon sx={{ color: gold }} />
              <Typography sx={{ lineHeight: 2 }}>
                إربد – إشارة بردى – طريق حوارة
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            borderTop: "1px solid #ffffff30",
            my: 2,
          }}
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: 4,
            py: 4,
          }}
        >
          {footerLinks.map((section) => (
            <Box key={section.title}>
              <Typography
                fontWeight="bold"
                sx={{
                  color: gold,
                  mb: 2.5,
                  fontSize: 17,
                }}
              >
                {section.title}
              </Typography>

              {section.links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  underline="none"
                  sx={{
                    display: "block",
                    color: muted,
                    fontSize: 14,
                    mb: 1.5,
                    transition: "0.2s",
                    "&:hover": {
                      color: gold,
                      paddingRight: "5px",
                    },
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            borderTop: "1px solid #ffffff30",
            pt: 3,
            mt: 2,
            textAlign: "center",
          }}
        >
          <Typography variant="body2" sx={{ color: muted }}>
            © {new Date().getFullYear()} جميع الحقوق محفوظة — Hasan Abu Hatab
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
