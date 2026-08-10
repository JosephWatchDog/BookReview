export type Book = {
  id: string;
  title: string;
  author: string;
  coverUrl?: string;
  description?: string;
  genres?: string[];
  averageRating?: number;
  ratingsCount?: number;
};

export type Review = {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  rating: number;
  text: string;
  createdAt: string;
};

export type UserBook = {
  userId: string;
  bookId: string;
  status: ReadingStatus;
};