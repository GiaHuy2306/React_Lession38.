import { useEffect, useState, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "./custom/hook";
import type { RootState } from "./store";
import { fetchData, deleteBook } from "./slices/bookSlice";

import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import BookSearchSortFilter from "./components/BookSearchSortFilter";
import type { Book } from "./components/types";
import { Button, CircularProgress } from "@mui/material";

function App() {
  const { books, status, error } = useAppSelector(
    (state: RootState) => state.book
  );
  const dispatch = useAppDispatch();

  // state điều khiển
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"title" | "year">("title");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [openForm, setOpenForm] = useState(false);

  // fetch data lần đầu
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchData());
    }
  }, [dispatch, status]);

  // lấy danh mục từ sách
  const categories = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => set.add(b.category));
    return Array.from(set);
  }, [books]);

  // áp dụng search, filter, sort
  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (search.trim()) {
      result = result.filter(
        (b) =>
          b.bookName.toLowerCase().includes(search.toLowerCase()) ||
          b.author.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      result = result.filter((b) => b.category === category);
    }

    result.sort((a, b) => {
      if (sortBy === "title") {
        return sortDir === "asc"
          ? a.bookName.localeCompare(b.bookName)
          : b.bookName.localeCompare(a.bookName);
      } else {
        return sortDir === "asc" ? a.year - b.year : b.year - a.year;
      }
    });

    return result;
  }, [books, search, category, sortBy, sortDir]);

  // CRUD handlers
  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setOpenForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sách này không?")) {
      dispatch(deleteBook(id));
    }
  };

  const handleCloseForm = () => {
    setEditingBook(null);
    setOpenForm(false);
  };

  const handleClear = () => {
    setSearch("");
    setCategory("all");
    setSortBy("title");
    setSortDir("asc");
  };

  

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">📚 Book Library Manager</h1>

      {/* Nút thêm */}
      <div className="flex gap-4 mb-4">
        <Button
          variant="contained"
          color="primary"
          onClick={() => setOpenForm(true)}
        >
          Add Book
        </Button>
      </div>

      {/* Thanh tìm kiếm / lọc / sắp xếp */}
      <div className="mt-4">
        <BookSearchSortFilter
          search={search}
          category={category}
          sortBy={sortBy}
          sortDir={sortDir}
          categories={categories}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onSortChange={(by, dir) => {
            setSortBy(by);
            setSortDir(dir);
          }}
          onClear={handleClear}
          />
        </div>
          
      {/* Loading */}
      {status === "pending" && (
        <div className="flex justify-center py-8">
          <CircularProgress />
        </div>
      )}

      {/* Lỗi */}
      {status === "rejected" && (
        <p className="text-red-500">Lỗi: {error?.message}</p>
      )}

      {/* Danh sách */}
      {status === "fulfilled" && (
        filteredBooks.length === 0 ? (
          <div className="text-center text-gray-500 py-8">No books found</div>
          ): (
            <div className="mt-6">
            <BookList
              books={filteredBooks}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
          )
      )}

      {/* Form thêm / sửa */}
      <BookForm
        open={openForm}
        onClose={handleCloseForm}
        editingBook={editingBook}
      />
    </div>
  );
}

export default App;
