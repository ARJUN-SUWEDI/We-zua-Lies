import { BookCard, Book } from "./BookCard";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"; // This component doesn't exist yet, we'll create it.

const currentlyReading: Book[] = [
  {
    title: "The Pragmatic Programmer",
    author: "Andy Hunt & Dave Thomas",
    image: "https://placehold.co/300x400/2E2E3A/FFFFFF?text=Book+Cover",
    summary: "A classic book on software engineering and craftsmanship.",
    learnings: "The importance of writing clean, maintainable, and adaptable code.",
    tags: ["Software Engineering", "Best Practices"],
  },
];

const finishedReading: Book[] = [
  {
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    image: "https://placehold.co/300x400/2E2E3A/FFFFFF?text=Book+Cover",
    summary: "A fascinating look at the history of our species.",
    learnings: "The power of shared myths and stories in human cooperation.",
    tags: ["History", "Anthropology"],
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    image: "https://placehold.co/300x400/2E2E3A/FFFFFF?text=Book+Cover",
    summary: "A practical guide to building good habits and breaking bad ones.",
    learnings: "The concept of '1% better every day' and its compounding effect.",
    tags: ["Self-Help", "Productivity"],
  },
];

export function ReadingList() {
  return (
    <section id="reading" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What I'm Reading
        </h2>
        <Tabs defaultValue="currently" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mx-auto max-w-md">
            <TabsTrigger value="currently">Currently Reading</TabsTrigger>
            <TabsTrigger value="finished">Finished</TabsTrigger>
            <TabsTrigger value="tbr">To Be Read</TabsTrigger>
          </TabsList>
          <TabsContent value="currently" className="mt-8">
            <div className="space-y-8">
              {currentlyReading.map((book) => (
                <BookCard key={book.title} book={book} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="finished" className="mt-8">
            <div className="space-y-8">
              {finishedReading.map((book) => (
                <BookCard key={book.title} book={book} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="tbr" className="mt-8">
            <p className="text-center text-muted-foreground">Coming soon!</p>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
} 