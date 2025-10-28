
import { BookOpen, User} from "lucide-react"

export default function SearchTabs({ searchType, onSearchTypeChange }) {
  const tabs = [
    { id: "title", label: "Title", icon: BookOpen },
    { id: "author", label: "Author", icon: User },
   
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = searchType === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onSearchTypeChange(tab.id)}
            variant={isActive ? "default" : "outline"}
            className={`flex items-center gap-2 rounded-full px-6 py-2 transition-all duration-200 ${
              isActive
                ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20"
                : "border-2 border-border/50 hover:border-primary/50 hover:bg-secondary/50"
            }`}
          >
            <Icon className="h-4 w-4" />
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
