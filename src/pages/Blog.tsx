import { useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Clock, User } from "lucide-react";
import blogPosts from "@/data/blogPosts.json";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = blogPosts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-center mb-6">Mental Wellness Blog</h1>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Evidence-based articles, practical tips, and expert guidance for managing workplace stress and cultivating mindfulness.
          </p>

          <div className="relative mb-12">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="space-y-8">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="p-6 shadow-card hover:shadow-soft transition-all">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">{post.category}</span>
                </div>
                <Link to={`/blog/${post.id}`}>
                  <h2 className="text-2xl font-semibold mb-3 hover:text-primary transition-colors">{post.title}</h2>
                </Link>
                <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
                <Button asChild variant="outline">
                  <Link to={`/blog/${post.id}`}>Read More</Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;