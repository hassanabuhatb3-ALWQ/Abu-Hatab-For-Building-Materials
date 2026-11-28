import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  TextField,
  Button,
  Menu,
  MenuItem,
  InputAdornment,
  IconButton,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonIcon from "@mui/icons-material/Person";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import GridViewIcon from "@mui/icons-material/GridView";

import { useState } from "react";
import useAuth from "./Hooks/useAuth";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <AppBar position="static" sx={{ backgroundColor: "#081D49" }}>
      <Toolbar
        dir="rtl"
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
          gap: 4,
          py: 1,
          px: 3,
        }}
      >
        {/* Logo */}

        <Box
          dir="rtl"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box
            component="img"
            src="/logo.png.webp"
            alt="Abu Hatab Logo"
            sx={{
              width: 75,
              height: 75,
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <Box sx={{ textAlign: "right" }}>
            <Typography
              variant="h4"
              sx={{
                color: "#F4BD24",
                fontWeight: "bold",
                fontFamily: "Arial !important",
                whiteSpace: "nowrap",
              }}
            >
              أبو حطب
            </Typography>

            <Typography variant="body1" sx={{ color: "white" }}>
              لمواد البناء
            </Typography>
          </Box>
        </Box>

        {/* Search */}

        <TextField
          placeholder="ابحث عن منتج..."
          variant="outlined"
          size="small"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <IconButton
                    sx={{
                      backgroundColor: "#F4BD24",
                      color: "white",
                      width: 35.5,
                      height: 35.5,
                      "&:hover": {
                        backgroundColor: "#12366B",
                      },
                    }}
                  >
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={{
            width: 480,
            backgroundColor: "white",
            borderRadius: 10,
            "& .MuiOutlinedInput-root fieldset": {
              borderColor: "#F4BD24",
              borderWidth: 2,
              borderRadius: "50px",
            },
            "& .MuiOutlinedInput-root.Mui-focused fieldset": {
              borderColor: "#F4BD24",
            },
          }}
        />

        {/* Shopping Cart */}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <ShoppingCartOutlinedIcon
            sx={{
              color: "#F4BD24",
              fontSize: 25,
              cursor: "pointer",
            }}
          />

          <Typography
            sx={{
              color: "#d9d2d2",
              fontSize: 15,
              fontWeight: 700,
              fontFamily: "revert",
            }}
          >
            السلة
          </Typography>
        </Box>

        {/* Login and Logout */}

        {user ? (
          <Button
            onClick={handleLogout}
            sx={{
              color: "white",
              display: "flex",
              flexDirection: "column",
              gap: 0,
              fontSize: 12,
              fontWeight: "bold",
              whiteSpace: "nowrap",
            }}
          >
            <PersonIcon
              sx={{
                fontSize: 35,
                color: "#F4BD24",
              }}
            />
            {user.name}
            تسجيل الخروج
          </Button>
        ) : (
          <Button
            onClick={() => navigate("/login")}
            sx={{
              color: "#f5f4f1",
              display: "flex",
              flexDirection: "column",
              gap: 0,
              fontSize: 10,
              fontWeight: "bold",
              whiteSpace: "nowrap",
            }}
          >
            <PersonIcon
              sx={{
                fontSize: 35,
                color: "#F4BD24",
              }}
            />
            تسجيل الدخول
          </Button>
        )}

        {/* Location */}

        <Button
          href="https://maps.app.goo.gl/skC79pVxGBpWQxs49"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            backgroundColor: "#04102B",
            color: "white",
            borderRadius: "50px",
            px: 3,
            py: 1,
            gap: 1.5,
            "&:hover": {
              backgroundColor: "#142D58",
            },
          }}
        >
          <LocationOnOutlinedIcon sx={{ fontSize: 28 }} />

          <Box sx={{ textAlign: "right" }}>
            <Typography sx={{ fontSize: 15, fontWeight: "bold" }}>
              الأردن - إربد
            </Typography>

            <Typography sx={{ fontSize: 12, color: "#F4BD24" }}>
              اضغط لعرض الموقع
            </Typography>
          </Box>
        </Button>

        {/* Customer Support */}

        <Button
          sx={{
            color: "white",
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            fontSize: 13,
            fontWeight: "bold",
            whiteSpace: "nowrap",
          }}
        >
          <TipsAndUpdatesIcon sx={{ fontSize: 28, color: "#F4BD24" }} />
          احكيلنا مشكلتك
        </Button>

        {/* Offers */}

        <Button
          sx={{
            color: "white",
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            fontSize: 13,
            fontWeight: "bold",
            whiteSpace: "nowrap",
          }}
        >
          <LocalOfferOutlinedIcon sx={{ fontSize: 28, color: "#F4BD24" }} />
          العروض والخصومات
        </Button>

        {/* Categories */}

        <Button
          onClick={handleOpen}
          sx={{
            color: "white",
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            fontSize: 13,
            fontWeight: "bold",
            whiteSpace: "nowrap",
          }}
        >
          <GridViewIcon sx={{ fontSize: 28, color: "#F4BD24" }} />
          الأقسام
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          slotProps={{
            paper: {
              sx: {
                width: 550,
                maxWidth: "95vw",
                borderRadius: 3,
                mt: 1,
                borderTop: "4px solid #F4BD24",
                boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
              },
            },
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
              },
              gap: 2,
              p: 3,
              direction: "rtl",
            }}
          >
            {[
              {
                title: "العدد الكهربائية والشحن",
                items: ["درلات", "صواريخ", "مناشير"],
              },
              {
                title: "السباكة",
                items: ["خلاطات", "مواسير", "مستلزمات السباكة"],
              },
              {
                title: "الإنارة والكهرباء",
                items: ["كشافات", "لمبات", "إنارة شمسية"],
              },
              {
                title: "المعدات الزراعية",
                items: ["حراثات", "مناشير حطب", "معدات قطف الزيتون"],
              },
              {
                title: "الدهان والعزل",
                items: ["الالوان", "الانواع"],
              },
              {
                title: "مستلزمات الحداده والنجاره",
                items: ["البراغي", "ايادي ابواب"],
              },
            ].map((category) => (
              <Box
                key={category.title}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: "#F7F9FC",
                  border: "1px solid #E5EAF2",
                }}
              >
                <Typography
                  sx={{
                    color: "#081D49",
                    fontWeight: "bold",
                    mb: 1,
                    borderBottom: "2px solid #F4BD24",
                    pb: 1,
                  }}
                >
                  {category.title}
                </Typography>

                {category.items.map((item) => (
                  <MenuItem
                    key={item}
                    onClick={handleClose}
                    sx={{
                      borderRadius: 1,
                      fontSize: 14,
                      "&:hover": {
                        backgroundColor: "#FFF1C2",
                        color: "#081D49",
                      },
                    }}
                  >
                    {item}
                  </MenuItem>
                ))}
              </Box>
            ))}
          </Box>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
