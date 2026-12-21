type Article = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default async function Page() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const articles: Article[] = await response.json();

  return (
    <div>
      {articles.map((article) => (
        <div key={article.id}>
          <h1> {article.title} </h1>
        </div>
      ))}
    </div>
  );
}
