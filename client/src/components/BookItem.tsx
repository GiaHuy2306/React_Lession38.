import { Card, CardContent, IconButton, Typography } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';

import type { Book } from './types';

interface Props {
    book: Book;
    onEdit: (book: Book) => void;
    onDelete: (id: string) => void;
}

function BookItem ({ book, onEdit, onDelete}: Props) {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="flex justify-between items-center">
        <div>
          <Typography variant="h6">{book.bookName}</Typography>
          <Typography variant="body2" className="text-gray-600">
            {book.author}• {book.year}• {book.category} 
          </Typography>
        </div>
        <div className="flex gap-2">
          <IconButton size="small" onClick={() => onEdit(book)}>
            <Edit fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => onDelete(book.id)}>
            <Delete fontSize="small" />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
};

export default BookItem;