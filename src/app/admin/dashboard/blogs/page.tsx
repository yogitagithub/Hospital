"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, Trash2, Loader2, Calendar, User } from "lucide-react";
import { toast } from "sonner";

export default function ManageBlogsPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    const { data } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
    setBlogs(data || []);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const blogData = {
      title: formData.get("title") as string,
      author: formData.get("author") as string,
      publish_date: formData.get("publish_date") as string,
      image_url: formData.get("image_url") as string,
      content: formData.get("content") as string,
    };

    if (editingBlog) {
      const { error } = await supabase.from('blogs').update(blogData).eq('id', editingBlog.id);
      if (error) toast.error("Failed to update blog");
      else {
        toast.success("Blog updated successfully");
        setIsDialogOpen(false);
        fetchData();
      }
    } else {
      const { error } = await supabase.from('blogs').insert([blogData]);
      if (error) toast.error("Failed to add blog");
      else {
        toast.success("Blog added successfully");
        setIsDialogOpen(false);
        fetchData();
      }
    }
  }

  async function handleDelete(id: number) {
    if (confirm("Are you sure you want to delete this blog?")) {
      const { error } = await supabase.from('blogs').delete().eq('id', id);
      if (error) toast.error("Failed to delete blog");
      else {
        toast.success("Blog deleted successfully");
        fetchData();
      }
    }
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Blogs</h1>
          <p className="text-gray-500">Create and manage health-related articles.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) setEditingBlog(null);
        }}>
          <DialogTrigger asChild>
            <Button className="bg-[#11799B] hover:bg-[#004E69]">
              <Plus className="mr-2 h-4 w-4" /> Add Blog
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{editingBlog ? "Edit Blog" : "Add New Blog"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" defaultValue={editingBlog?.title} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="author">Author</Label>
                  <Input id="author" name="author" defaultValue={editingBlog?.author} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="publish_date">Publish Date</Label>
                  <Input id="publish_date" name="publish_date" defaultValue={editingBlog?.publish_date} placeholder="e.g. Oct 24, 2023" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_url">Image URL</Label>
                <Input id="image_url" name="image_url" defaultValue={editingBlog?.image_url} placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea id="content" name="content" defaultValue={editingBlog?.content} rows={4} />
              </div>
              <Button type="submit" className="w-full bg-[#11799B] hover:bg-[#004E69]">
                {editingBlog ? "Update Blog" : "Save Blog"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center p-12">
            <Loader2 className="h-8 w-8 animate-spin text-[#11799B]" />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {blogs.map((blog) => (
                <TableRow key={blog.id}>
                  <TableCell className="font-medium max-w-[300px] truncate">{blog.title}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-gray-500">
                      <User size={14} />
                      {blog.author}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Calendar size={14} />
                      {blog.publish_date}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => {
                        setEditingBlog(blog);
                        setIsDialogOpen(true);
                      }}>
                        <Pencil className="h-4 w-4 text-blue-600" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(blog.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {blogs.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                    No blogs found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
