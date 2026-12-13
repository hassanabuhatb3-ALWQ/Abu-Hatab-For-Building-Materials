
import { useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Box,
} from "@mui/material";

import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";

function SupportDialog({ open, handleClose }) {

  const [name, setName] = useState("");
  const [problem, setProblem] = useState("");

  function handleSend() {

    if (!name.trim() || !problem.trim()) {
      return;
    }

    const message = `السلام عليكم، محلات أبو حطب لمواد البناء

الاسم: ${name}

المشكلة: ${problem}

أرغب بالحصول على المساعدة.`;

    const url = `https://wa.me/962790018160?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");

    setName("");
    setProblem("");
    handleClose();
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      dir="rtl"
    >
      <DialogTitle
        sx={{
          color: "#081D49",
          fontWeight: "bold",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <TipsAndUpdatesIcon
            sx={{
              color: "#F4BD24",
              fontSize: 35,
            }}
          />

          احكيلنا مشكلتك
        </Box>
      </DialogTitle>

      <DialogContent>

        <Typography
          sx={{
            color: "gray",
            mb: 2,
          }}
        >
          عندك مشكلة بالصحي أو الكهرباء أو العدد الصناعية؟
          احكيلنا التفاصيل وخلينا نساعدك بالحل المناسب.
        </Typography>

        <TextField
          label="الاسم"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          margin="normal"
        />

        <TextField
          label="اشرح مشكلتك"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          fullWidth
          multiline
          rows={5}
          margin="normal"
        />

      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 1 }}>

        <Button
          onClick={handleClose}
          sx={{ color: "#081D49" }}
        >
          إلغاء
        </Button>

        <Button
          variant="contained"
          onClick={handleSend}
          disabled={!name.trim() || !problem.trim()}
          sx={{
            backgroundColor: "#15803D",
            color: "white",
            fontWeight: "bold",
            gap: 1,
          }}
        >
          <WhatsAppIcon />
          إرسال عبر واتساب
        </Button>

      </DialogActions>
    </Dialog>
  );
}

export default SupportDialog;
