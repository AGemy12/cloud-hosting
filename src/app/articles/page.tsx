import { Suspense } from "react";
import { connection } from "next/server";

type Article = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

async function ArticlesList() {
  await connection(); // يجعل هذا الجزء ديناميكيًا في وقت الطلب بدون dynamic config

  let articles: Article[] = [];
  let errorMessage: string | null = null;

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    articles = (await response.json()) as Article[];
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "تعذر جلب المقالات من الخادم.";
  }

  if (errorMessage) {
    return (
      <div className="p-6 text-red-500">
        <p>حدث خطأ أثناء تحميل المقالات: {errorMessage}</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-3">
      {articles.map((article) => (
        <div key={article.id}>
          <h1>{article.title}</h1>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="p-6">جاري تحميل المقالات...</div>}>
      <ArticlesList />
    </Suspense>
  );
}