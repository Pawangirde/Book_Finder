
import BookCard from "./BookCard"

export default function BookGrid({ books, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-80 animate-pulse rounded-xl bg-gradient-to-br from-muted to-muted/50" />
        ))}
      </div>
    )
  }

  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-card/50 py-16 text-center">
        <div className="mb-4 text-4xl">🔍</div>
        <h3 className="mb-2 text-lg font-semibold text-foreground">No books found</h3>
        <p className="text-muted-foreground">Try a different search term or search method</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {books.map((book) => (
        <BookCard key={book.key} book={book} />
      ))}
    </div>
  )
}
