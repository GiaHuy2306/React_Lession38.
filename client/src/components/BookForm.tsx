import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useAppDispatch } from "../custom/hook";
import { useEffect, useState } from "react";
import type { Book } from "./types";
import { addBook, updateBook } from "../slices/bookSlice";

interface Props {
  open: boolean;
  onClose: () => void;
  editingBook: Book | null;
}

function BookForm({ open, onClose, editingBook }: Props) {
  const dispatch = useAppDispatch();
  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState<string>("");
  const [category, setCategory] = useState("");
  const [editId, setEditId] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const parsedYear = Number(year);

  const [errors, setErrors] = useState({
    bookName: "",
    author: "",
    year: "",
    category: "",
  });

  const resetForm = () => {
    setBookName("");
    setAuthor("");
    setYear("");
    setCategory("");
    setEditId("");
    setIsEditing(false);
  };

  useEffect(() => {
    if (editingBook) {
      setBookName(editingBook.bookName);
      setAuthor(editingBook.author);
      setYear(editingBook.year.toString());
      setCategory(editingBook.category);
      setEditId(editingBook.id);
      setIsEditing(true);
    } else {
      resetForm();
    }
    setErrors({ bookName: "", author: "", year: "", category: "" });
  }, [editingBook]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;
    const newErrors = { bookName: "", author: "", year: "", category: "" };

    if (!bookName.trim()) {
      newErrors.bookName = "Tên sách không được để trống";
      hasError = true;
    }
    if (!author.trim()) {
      newErrors.author = "Tên tác giả không được để trống";
      hasError = true;
    }
    if (!year.trim()) {
      newErrors.year = "Năm xuất bản không được để trống";
      hasError = true;
    } else if (isNaN(Number(year))) {
      newErrors.year = "Năm xuất bản phải là số";
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    if (!category.trim()) {
      newErrors.category = "Danh mục không được để trống";
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    if (isEditing && editId) {
      dispatch(
        updateBook({
          id: editId,
          bookName,
          author,
          year: parsedYear,
          category,
        })
      );
    } else {
      dispatch(
        addBook({
          bookName,
          author,
          year: parsedYear,
          category,
        })
      );
    }
    resetForm();
    onClose();
  };


  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <DialogTitle>{isEditing ? "Sửa sách" : "Thêm sách"}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            fullWidth
            autoFocus
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
            label="Title"
            error={!!errors.bookName}
            helperText={errors.bookName}
          />
          <TextField
            fullWidth
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            label="Author"
            error={!!errors.author}
            helperText={errors.author}
          />
          <TextField
            type="number"
            fullWidth
            value={year ?? ""}
            onChange={(e) => setYear(e.target.value)}
            label="Year"
            error={!!errors.year}
            helperText={errors.year}
          />
          <TextField
            fullWidth
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            label="Category"
            error={!!errors.category}
            helperText={errors.category}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {isEditing ? "Cập nhật" : "Thêm"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default BookForm;