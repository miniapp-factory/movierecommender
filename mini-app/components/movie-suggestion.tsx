"use client";
import { useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

const movies = {
  Action: ["Mad Max: Fury Road", "John Wick", "Die Hard"],
  Comedy: ["The Grand Budapest Hotel", "Superbad", "The Hangover"],
  Drama: ["The Shawshank Redemption", "Forrest Gump", "The Godfather"],
};

export default function MovieSuggestion() {
  const [genre, setGenre] = useState<keyof typeof movies>("Action");

  return (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <label className="flex flex-col gap-1">
        <span className="font-medium">Select a genre:</span>
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value as keyof typeof movies)}
          className="border rounded px-2 py-1"
        >
          {Object.keys(movies).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4">
        {movies[genre].map((movie, idx) => (
          <Card key={idx}>
            <CardHeader>
              <CardTitle>{movie}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
