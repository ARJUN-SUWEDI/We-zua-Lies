import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type Book = {
  title: string;
  author: string;
  image: string;
  summary: string;
  learnings: string;
  tags: string[];
};

type BookCardProps = {
  book: Book;
};

export function BookCard({ book }: BookCardProps) {
  return (
    <Card className="flex flex-col md:flex-row overflow-hidden">
      <CardHeader className="p-0 w-full md:w-1/3">
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={book.image}
            alt={book.title}
            layout="fill"
            objectFit="cover"
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="mb-2">{book.title}</CardTitle>
        <p className="text-sm font-medium text-muted-foreground mb-4">
          by {book.author}
        </p>
        <p className="text-sm mb-4">{book.summary}</p>
        <div className="mb-4">
          <h4 className="font-semibold text-sm mb-2">What I Learned:</h4>
          <p className="text-sm text-muted-foreground">{book.learnings}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {book.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
} 