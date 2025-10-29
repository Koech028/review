// src/pages/ArticlePage.tsx
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { blogsAPI } from "@/api/blogsAPI";

const ArticlePage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
  if (article?.content) {
    const links = document.querySelectorAll(".prose a");
    links.forEach(link => {
      (link as HTMLAnchorElement).setAttribute("target", "_blank");
      (link as HTMLAnchorElement).setAttribute("rel", "noopener noreferrer");
    });
  }
}, [article]);


  useEffect(() => {
    const fetchArticle = async () => {
      try {
        if (!slug) {
          setError("Invalid article ID");
          setLoading(false);
          return;
        }

        const data = await blogsAPI.get(slug); // Use API service
        if (data) {
          setArticle(data);
        } else {
          setError("Article not found");
        }
      } catch (err) {
        console.error("Error fetching article:", err);
        setError("Failed to load article");
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="container mx-auto px-4 py-24 text-center">
          <p>Loading article...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-8">
            {error || "The article you're looking for doesn't exist."}
          </p>
          <Link to="/blog" className="text-primary hover:underline">
            ← Back to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-primary mb-8 hover:underline"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
        </button>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold mb-2">
              {article.title}
            </CardTitle>
            <p className="text-muted-foreground mb-2">
              {article.category} • {new Date(article.created_at).toLocaleDateString()}
            </p>
          </CardHeader>
          <CardContent>
            <div
              className="prose prose-lg max-w-none text-foreground"
             dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </CardContent>

        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default ArticlePage;
