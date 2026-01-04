

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";

export default function Home() {
  const apps = [
    {
      name: "TODOリストアプリ",
      description: "A simple and intuitive to-do list application.",
      url: "https://todo-app-woad-xi-92.vercel.app",
    },
    {
      name: "初代ポケモン図鑑アプリ",
      description: "A Pokedex of the original 151 Pokemon.",
      url: "https://pokemon-zukan-app.vercel.app",
    },
    {
      name: "迷路ゲーム",
      description: "A fun and challenging maze game.",
      url: "https://neon-crawler-mu.vercel.app",
    },
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Header />
      <main className="w-full max-w-7xl mx-auto px-2 sm:px-4 pt-24 sm:pt-32 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {apps.map((app) => (
            <Card
              key={app.name}
              className="bg-gray-800 border-gray-700 text-white flex flex-col"
            >
              <CardHeader className="flex-grow">
                <CardTitle>{app.name}</CardTitle>
                <CardDescription className="text-gray-400">
                  {app.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a href={app.url} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" className="w-full">
                    Go to App
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
