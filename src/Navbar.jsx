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
  Badge,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonIcon from "@mui/icons-material/Person";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import GridViewIcon from "@mui/icons-material/GridView";
import DashboardIcon from "@mui/icons-material/Dashboard";

import { useState } from "react";
import useAuth from "./Hooks/useAuth";
import { useNavigate } from "react-router-dom";
import useCart from "./Hooks/useCart";
import useCategories from "./Hooks/useCategories";
import Support from "./components/Support";

function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [search, setSearch] = useState("");
  const [supportOpen, setSupportOpen] = useState(false);

  const open = Boolean(anchorEl);

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { totalQuantity } = useCart();
  const { categories } = useCategories();

  const isManagement =
    user?.role === "admin" ||
    user?.role === "employee";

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

  function handleSearch() {
    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
    }
  }

  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: "#081D49" }}
    >
      <Toolbar
        dir="rtl"
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          flexWrap: {
            xs: "wrap",
            lg: "nowrap",
          },
          justifyContent: {
            xs: "space-between",
            lg: "flex-start",
          },
          gap: {
            xs: 1,
            sm: 2,
            lg: 1.5,
            xl: 2,
          },
          py: 1,
          px: {
            xs: 1,
            sm: 2,
            lg: 3,
          },
        }}
      >
        <Box
          dir="rtl"
          onClick={() => navigate("/")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, lg: 2 },
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src="/logo.png.webp"
            alt="Abu Hatab Logo"
            sx={{
              width: { xs: 45, sm: 60, xl: 75 },
              height: { xs: 45, sm: 60, xl: 75 },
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
                fontSize: { xs: 20, lg: 26, xl: 34 },
                whiteSpace: "nowrap",
              }}
            >
              أبو حطب
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "white",
                fontSize: { xs: 12, lg: 14, xl: 16 },
              }}
            >
              لمواد البناء
            </Typography>
          </Box>
        </Box>

        <TextField
          placeholder="ابحث عن منتج..."
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <IconButton
                    onClick={handleSearch}
                    aria-label="بحث"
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
            width: { xs: "100%", lg: "auto" },
            flex: { xs: "0 0 100%", lg: "1 1 0" },
            minWidth: 0,
            order: { xs: 3, lg: 0 },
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

        <Box
          onClick={() => navigate("/cart")}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            cursor: "pointer",
            gap: 0.5,
            flexShrink: 0,
          }}
        >
          <Badge
            badgeContent={totalQuantity}
            sx={{
              "& .MuiBadge-badge": {
                backgroundColor: "#F4BD24",
                color: "#081D49",
                fontWeight: "bold",
              },
            }}
          >
            <ShoppingCartOutlinedIcon
              sx={{
                color: "#F4BD24",
                fontSize: 28,
              }}
            />
          </Badge>

          <Typography
            sx={{
              color: "#d9d2d2",
              fontSize: { xs: 12, lg: 15 },
              fontWeight: 700,
              fontFamily: "revert",
            }}
          >
            السلة
          </Typography>
        </Box>

        {user ? (
          <Button
            onClick={handleLogout}
            sx={{
              color: "white",
              display: "flex",
              flexDirection: "column",
              gap: 0,
              minWidth: 0,
              px: 0.5,
              fontSize: { xs: 10, xl: 12 },
              fontWeight: "bold",
              maxWidth: { xs: 85, lg: 110 },
              overflowWrap: "anywhere",
              flexShrink: 0,
            }}
          >
            <PersonIcon
              sx={{
                fontSize: { xs: 28, lg: 35 },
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
              minWidth: 0,
              px: 0.5,
              fontSize: 10,
              fontWeight: "bold",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            <PersonIcon
              sx={{
                fontSize: { xs: 28, lg: 35 },
                color: "#F4BD24",
              }}
            />

            تسجيل الدخول
          </Button>
        )}

        {isManagement && (
          <Button
            onClick={() => navigate("/dashboard")}
            sx={{
              color: "white",
              display: "flex",
              flexDirection: "column",
              gap: 0.5,
              fontSize: { xs: 10, lg: 11, xl: 13 },
              fontWeight: "bold",
              whiteSpace: "nowrap",
              minWidth: 0,
              px: 0.5,
              flexShrink: 0,
              order: { xs: 4, lg: 0 },
            }}
          >
            <DashboardIcon
              sx={{
                fontSize: 28,
                color: "#F4BD24",
              }}
            />

            لوحة التحكم
          </Button>
        )}

        <Button
          href="https://maps.app.goo.gl/skC79pVxGBpWQxs49"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            backgroundColor: "#04102B",
            color: "white",
            borderRadius: "50px",
            px: { xs: 1, lg: 1.5, xl: 2 },
            py: 1,
            gap: 1,
            minWidth: 0,
            flexShrink: 0,
            order: { xs: 4, lg: 0 },
            "&:hover": {
              backgroundColor: "#142D58",
            },
          }}
        >
          <LocationOnOutlinedIcon
            sx={{ fontSize: { xs: 22, lg: 28 } }}
          />

          <Box sx={{ textAlign: "right" }}>
            <Typography
              sx={{
                fontSize: { xs: 10, lg: 12, xl: 15 },
                fontWeight: "bold",
                whiteSpace: "nowrap",
              }}
            >
              الأردن - إربد
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: 9, lg: 10, xl: 12 },
                color: "#F4BD24",
                whiteSpace: "nowrap",
              }}
            >
              اضغط لعرض الموقع
            </Typography>
          </Box>
        </Button>

        <Button
          onClick={() => setSupportOpen(true)}
          sx={{
            color: "white",
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            fontSize: { xs: 10, lg: 11, xl: 13 },
            fontWeight: "bold",
            whiteSpace: "nowrap",
            minWidth: 0,
            px: 0.5,
            flexShrink: 0,
            order: { xs: 4, lg: 0 },
          }}
        >
          <TipsAndUpdatesIcon
            sx={{
              fontSize: 28,
              color: "#F4BD24",
            }}
          />

          احكيلنا مشكلتك
        </Button>

        <Button
          onClick={() => navigate("/offers")}
          sx={{
            color: "white",
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            fontSize: { xs: 10, lg: 11, xl: 13 },
            fontWeight: "bold",
            whiteSpace: "nowrap",
            minWidth: 0,
            px: 0.5,
            flexShrink: 0,
            order: { xs: 4, lg: 0 },
          }}
        >
          <LocalOfferOutlinedIcon
            sx={{
              fontSize: 28,
              color: "#F4BD24",
            }}
          />

          العروض والخصومات
        </Button>

        <Button
          onClick={handleOpen}
          sx={{
            color: "white",
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            fontSize: { xs: 10, lg: 11, xl: 13 },
            fontWeight: "bold",
            whiteSpace: "nowrap",
            minWidth: 0,
            px: 0.5,
            flexShrink: 0,
            order: { xs: 4, lg: 0 },
          }}
        >
          <GridViewIcon
            sx={{
              fontSize: 28,
              color: "#F4BD24",
            }}
          />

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
              p: { xs: 1.5, sm: 3 },
              direction: "rtl",
            }}
          >
            {categories.map((category) => (
              <MenuItem
                key={category.name}
                onClick={() => {
                  handleClose();
                  navigate(
                    `/products?category=${encodeURIComponent(category.name)}`
                  );
                }}
                sx={{
                  p: 2,
                  gap: 2,
                  borderRadius: 2,
                  backgroundColor: "#F7F9FC",
                  border: "1px solid #E5EAF2",
                  whiteSpace: "normal",
                  "&:hover": {
                    backgroundColor: "#FFF1C2",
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
                    width: 55,
                    height: 55,
                    objectFit: "contain",
                  }}
                />

                <Typography
                  sx={{
                    color: "#081D49",
                    fontWeight: "bold",
                    fontSize: 14,
                  }}
                >
                  {category.name}
                </Typography>
              </MenuItem>
            ))}
          </Box>
        </Menu>
      </Toolbar>

      <Support
        open={supportOpen}
        handleClose={() => setSupportOpen(false)}
      />
    </AppBar>
  );
}

export default Navbar;