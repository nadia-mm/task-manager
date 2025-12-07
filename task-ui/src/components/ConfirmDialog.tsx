import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import { CANCEL_BUTTON_LABEL, CONFIRM_BUTTON_LABEL } from "../constants";

interface Props {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: "danger" | "warning";
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  variant = "warning"
}: Props) {
  return (
    <Dialog
      open={isOpen}
      onClose={onCancel}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {variant === "danger" ? (
          <ErrorIcon color="error" fontSize="large" />
        ) : (
          <WarningIcon color="warning" fontSize="large" />
        )}
        {title}
      </DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onCancel} variant="outlined">
          {CANCEL_BUTTON_LABEL}
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color={variant === "danger" ? "error" : "warning"}
          autoFocus
        >
          {CONFIRM_BUTTON_LABEL}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
