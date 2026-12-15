import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import useCategories from "../Hooks/useCategories";
import useProducts from "../Hooks/useProducts";

import AddCategory from "./AddCategory";
import EditCategory from "./EditCategory";
import DeleteCategory from "./DeleteCategory";

function CategoriesTable() {

  const { categories } = useCategories();
  const { products } = useProducts();

  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState(null);

  function handleOpen() {
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  function handleEdit(category) {
    setSelectedCategory(category);
    setEditOpen(true);
  }

  function handleEditClose() {
    setEditOpen(false);
    setSelectedCategory(null);
  }

  function handleDelete(category) {
    setSelectedCategory(category);
    setDeleteOpen(true);
  }

  function handleDeleteClose() {
    setDeleteOpen(false);
    setSelectedCategory(null);
  }

  function getProductsCount(categoryName) {
    return products.filter(
      (product) => product.category === categoryName
    ).length;
  }

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 4,
        p: { xs: 2, md: 3 },
        borderRadius: 3,
        border: "1px solid #E2E8F0",
      }}
    >

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >

        <Box>
          <Typography
            variant="h6"
            sx={{
              color: "#081D49",
              fontWeight: "bold",
            }}
          >
            Categories Management
          </Typography>

          <Typography
            sx={{
              color: "gray",
              fontSize: 14,
              mt: 1,
            }}
          >
            Total Categories: {categories.length}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpen}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Add Category
        </Button>

      </Box>

      <TableContainer>
        <Table sx={{ minWidth: 550 }}>

          <TableHead>
            <TableRow sx={{ backgroundColor: "#F2F4F8" }}>

              <TableCell sx={{ fontWeight: "bold" }}>
                Category
              </TableCell>

              <TableCell
                align="center"
                sx={{ fontWeight: "bold" }}
              >
                Products
              </TableCell>

              <TableCell
                align="center"
                sx={{ fontWeight: "bold" }}
              >
                Actions
              </TableCell>

            </TableRow>
          </TableHead>

          <TableBody>

            {categories.map((category) => (

              <TableRow key={category.name} hover>

                <TableCell>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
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
                        width: 75,
                        height: 65,
                        objectFit: "cover",
                        borderRadius: 2,
                        border: "1px solid #E2E8F0",
                      }}
                    />

                    <Typography
                      sx={{
                        color: "#081D49",
                        fontWeight: "bold",
                      }}
                    >
                      {category.name}
                    </Typography>

                  </Box>

                </TableCell>

                <TableCell align="center">

                  <Chip
                    label={`${getProductsCount(category.name)} Products`}
                    sx={{
                      backgroundColor: "#E8EEF8",
                      color: "#081D49",
                      fontWeight: "bold",
                    }}
                  />

                </TableCell>

                <TableCell align="center">

                  <IconButton
                    onClick={() => handleEdit(category)}
                    aria-label={`Edit ${category.name}`}
                    sx={{ color: "#081D49" }}
                  >
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    onClick={() => handleDelete(category)}
                    aria-label={`Delete ${category.name}`}
                    sx={{ color: "#DC2626" }}
                  >
                    <DeleteIcon />
                  </IconButton>

                </TableCell>

              </TableRow>

            ))}

            {categories.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  No categories available
                </TableCell>
              </TableRow>
            )}

          </TableBody>

        </Table>
      </TableContainer>

      <AddCategory
        open={open}
        handleClose={handleClose}
      />

      <EditCategory
        open={editOpen}
        handleClose={handleEditClose}
        category={selectedCategory}
      />

      <DeleteCategory
        open={deleteOpen}
        handleClose={handleDeleteClose}
        category={selectedCategory}
      />

    </Paper>
  );
}

export default CategoriesTable;