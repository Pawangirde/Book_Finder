
import { BookOpen, Calendar, User } from "lucide-react"

export default function BookCard({ book }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">
      {/* Cover Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        {book.cover ? (
          <img
            src={book.cover || "/placeholder.svg"}
            alt={book.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <BookOpen className="h-12 w-12 text-muted-foreground/30" />
          </div>
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Content */}
      <div className="space-y-3 p-4">
        <div>
          <h3 className="line-clamp-2 font-semibold text-foreground group-hover:text-primary transition-colors">
            {book.title}
          </h3>
          <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <User className="h-3 w-3" />
            <span className="line-clamp-1">{book.author}</span>
          </div>
        </div>

        {/* Meta Info */}
        <div className="space-y-2 border-t border-border/50 pt-3">
          {book.year && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{book.year}</span>
            </div>
          )}
          {book.pages && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <BookOpen className="h-3 w-3" />
              <span>{book.pages} pages</span>
            </div>
          )}
          {book.isbn && (
            <div className="text-xs text-muted-foreground">
              <span className="font-medium">ISBN:</span> {book.isbn}
            </div>
          )}
        </div>

        {/* Description */}
        {book.description && (
          <p className="line-clamp-2 text-xs text-muted-foreground italic">
            {book.description}
          </p>
        )}
      </div>

      {/* Action Button */}
      <div className="border-t border-border/50 p-4">
        <button className="w-full rounded-lg bg-gradient-to-r from-primary/80 to-accent/80 py-2 text-sm font-medium text-primary-foreground transition-all duration-200 hover:from-primary hover:to-accent hover:shadow-lg hover:shadow-primary/20">
          View Details
        </button>
      </div>
    </div>
  )
}
