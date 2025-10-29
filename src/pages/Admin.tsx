import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { blogsAPI } from "@/api/blogsAPI";
import { contactsAPI } from "@/api/contactsAPI";
import { authAPI } from "@/api/authAPI";
import { Plus, Edit, Trash2 } from "lucide-react";

const Admin = () => {
  const { toast } = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [blogs, setBlogs] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [editingBlog, setEditingBlog] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "",
  });
  const [replyingContact, setReplyingContact] = useState<any | null>(null);
  const [replyMessage, setReplyMessage] = useState("");

  // ---------- Auth ----------
  const checkLogin = async () => {
    try {
      const res = await authAPI.verify();
      if (res.valid) setIsLoggedIn(true);
    } catch {
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authAPI.login(email, password);
      setIsLoggedIn(true);
      toast({ title: "Login successful" });
    } catch {
      toast({ title: "Login failed", variant: "destructive" });
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      setIsLoggedIn(false);
      toast({ title: "Logged out" });
    } catch {
      toast({ title: "Logout failed", variant: "destructive" });
    }
  };

  // ---------- Data ----------
  const fetchData = async () => {
    try {
      const [blogList, contactList] = await Promise.all([
        blogsAPI.list(),
        contactsAPI.list(),
      ]);
      setBlogs(blogList);
      setContacts(contactList);
    } catch {
      toast({ title: "Failed to fetch data", variant: "destructive" });
    }
  };

  useEffect(() => {
    if (isLoggedIn) fetchData();
  }, [isLoggedIn]);

  // ---------- Blog ----------
  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBlog) {
        const updated = await blogsAPI.update(editingBlog._id, formData);
        setBlogs((prev) =>
          prev.map((b) => (b._id === editingBlog._id ? updated : b))
        );
        toast({ title: "Blog updated" });
      } else {
        const created = await blogsAPI.create(formData);
        setBlogs((prev) => [created, ...prev]);
        toast({ title: "Blog added" });
      }
      setShowForm(false);
      setEditingBlog(null);
      setFormData({ title: "", content: "", category: "" });
    } catch (error) {
      console.error("Error saving blog:", error);
      toast({ title: "Error saving blog", variant: "destructive" });
    }
  };

  const handleDeleteBlog = async (id: string) => {
    try {
      await blogsAPI.delete(id);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
      toast({ title: "Blog deleted" });
    } catch {
      toast({ title: "Error deleting blog", variant: "destructive" });
    }
  };

  // ---------- ReactQuill image upload ----------
  const imageHandler = function (this: any) {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;

      const fd = new FormData();
      fd.append("image", file);

      try {
        const res = await fetch(
          "https://syntheticspro-haw3.onrender.com/api/upload",
          {
            method: "POST",
            body: fd,
          }
        );

        if (!res.ok) throw new Error("Upload failed");
        const data = await res.json();
        const range = this.quill.getSelection(true);
        this.quill.insertEmbed(range.index, "image", data.url);
        this.quill.setSelection(range.index + 1);
      } catch (err) {
        console.error("Image upload failed:", err);
      }
    };
  };

  const quillModules = {
    toolbar: {
      container: [
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image"],
        ["clean"],
      ],
      handlers: { image: imageHandler },
    },
  };

  // ---------- Contacts ----------
  const handleReply = async (id: string) => {
    try {
      await contactsAPI.reply(id, { content: replyMessage });
      setReplyingContact(null);
      setReplyMessage("");
      toast({ title: "Reply sent!" });
      fetchData();
    } catch {
      toast({ title: "Failed to send reply", variant: "destructive" });
    }
  };

  // ---------- Login UI ----------
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
            <CardDescription>Access your blog dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
              />
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
              />
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---------- Dashboard ----------
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      <Tabs defaultValue="blogs">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="blogs">Blogs</TabsTrigger>
          <TabsTrigger value="contacts">Contacts</TabsTrigger>
        </TabsList>

        {/* Blogs Tab */}
        <TabsContent value="blogs">
          <div className="flex justify-between mb-4">
            <h2 className="text-xl font-semibold">Manage Blogs</h2>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="mr-2 h-4 w-4" /> Add Blog
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {blogs.map((b) => (
              <Card key={b._id}>
                <CardHeader>
                  <CardTitle>{b.title}</CardTitle>
                  <CardDescription>{b.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-end space-x-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        setEditingBlog(b);
                        setFormData({
                          title: b.title || "",
                          content: b.content || "",
                          category: b.category || "",
                        });
                        setTimeout(() => setShowForm(true), 50);
                      }}
                    >
                      <Edit className="h-4 w-4 mr-1" /> Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDeleteBlog(b._id)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" /> Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Blog Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center overflow-y-auto py-10 transition-opacity duration-150">
              <Card className="w-full max-w-4xl p-6 max-h-[90vh] overflow-y-auto">
                <CardHeader>
                  <CardTitle>
                    {editingBlog ? "Edit Blog" : "Add Blog"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleBlogSubmit} className="space-y-4">
                    <Input
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="Title"
                    />
                    <Input
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      placeholder="Category"
                    />
                    <div className="h-[400px] overflow-y-auto border rounded-md">
                      <ReactQuill
                        key={editingBlog ? editingBlog._id : "new-editor"}
                        theme="snow"
                        modules={quillModules}
                        value={String(formData.content || "")}
                        onChange={(value) =>
                          setFormData({ ...formData, content: value })
                        }
                        placeholder="Write your blog here... You can add images, links, and more"
                        className="h-full bg-white rounded-md"
                      />
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button
                        variant="outline"
                        onClick={() => setShowForm(false)}
                      >
                        Cancel
                      </Button>
                      <Button type="submit">
                        {editingBlog ? "Update" : "Add"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Contacts Tab */}
        <TabsContent value="contacts">
          {contacts.length === 0 ? (
            <p>No contacts yet.</p>
          ) : (
            <div className="space-y-4">
              {contacts.map((c) => (
                <Card key={c._id}>
                  <CardContent>
                    <h3 className="font-semibold">{c.name}</h3>
                    <p>{c.email}</p>
                    <p className="text-sm text-muted-foreground">
                      {c.message}
                    </p>
                    <div className="flex justify-end space-x-2 mt-2">
                      <Button size="sm" onClick={() => setReplyingContact(c)}>
                        Reply
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={async () => {
                          try {
                            await contactsAPI.delete(c._id);
                            setContacts((prev) =>
                              prev.filter((contact) => contact._id !== c._id)
                            );
                            toast({ title: "Contact deleted" });
                          } catch {
                            toast({
                              title: "Error deleting contact",
                              variant: "destructive",
                            });
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Reply Modal */}
          {replyingContact && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
              <Card className="w-full max-w-lg p-6">
                <CardHeader>
                  <CardTitle>Reply to {replyingContact.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder="Write your reply..."
                  />
                  <div className="flex justify-end mt-4 space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => setReplyingContact(null)}
                    >
                      Cancel
                    </Button>
                    <Button onClick={() => handleReply(replyingContact._id)}>
                      Send
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Admin;
