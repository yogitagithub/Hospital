"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Loader2, MapPin, Star } from "lucide-react";
import { toast } from "sonner";

export default function ManageHospitalsPage() {
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingHospital, setEditingHospital] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    const { data } = await supabase.from('hospitals').select('*').order('created_at', { ascending: false });
    setHospitals(data || []);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const hospitalData = {
      name: formData.get("name") as string,
      location: formData.get("location") as string,
      rating: parseFloat(formData.get("rating") as string),
      reviews_count: parseInt(formData.get("reviews_count") as string),
      image_url: formData.get("image_url") as string,
    };

    if (editingHospital) {
      const { error } = await supabase.from('hospitals').update(hospitalData).eq('id', editingHospital.id);
      if (error) toast.error("Failed to update hospital");
      else {
        toast.success("Hospital updated successfully");
        setIsDialogOpen(false);
        fetchData();
      }
    } else {
      const { error } = await supabase.from('hospitals').insert([hospitalData]);
      if (error) toast.error("Failed to add hospital");
      else {
        toast.success("Hospital added successfully");
        setIsDialogOpen(false);
        fetchData();
      }
    }
  }

  async function handleDelete(id: number) {
    if (confirm("Are you sure you want to delete this hospital?")) {
      const { error } = await supabase.from('hospitals').delete().eq('id', id);
      if (error) toast.error("Failed to delete hospital");
      else {
        toast.success("Hospital deleted successfully");
        fetchData();
      }
    }
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Hospitals</h1>
          <p className="text-gray-500">Manage partner hospitals and their details.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) setEditingHospital(null);
        }}>
          <DialogTrigger asChild>
            <Button className="bg-[#11799B] hover:bg-[#004E69]">
              <Plus className="mr-2 h-4 w-4" /> Add Hospital
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingHospital ? "Edit Hospital" : "Add New Hospital"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Hospital Name</Label>
                <Input id="name" name="name" defaultValue={editingHospital?.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" name="location" defaultValue={editingHospital?.location} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rating">Rating (0-5)</Label>
                  <Input id="rating" name="rating" type="number" step="0.1" min="0" max="5" defaultValue={editingHospital?.rating} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reviews_count">Reviews Count</Label>
                  <Input id="reviews_count" name="reviews_count" type="number" defaultValue={editingHospital?.reviews_count} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_url">Image URL</Label>
                <Input id="image_url" name="image_url" defaultValue={editingHospital?.image_url} placeholder="https://..." />
              </div>
              <Button type="submit" className="w-full bg-[#11799B] hover:bg-[#004E69]">
                {editingHospital ? "Update Hospital" : "Save Hospital"}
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
                <TableHead>Hospital</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Reviews</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hospitals.map((hospital) => (
                <TableRow key={hospital.id}>
                  <TableCell className="font-medium">{hospital.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-gray-500">
                      <MapPin size={14} />
                      {hospital.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-yellow-400 text-yellow-400" />
                      {hospital.rating}
                    </div>
                  </TableCell>
                  <TableCell>{hospital.reviews_count}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => {
                        setEditingHospital(hospital);
                        setIsDialogOpen(true);
                      }}>
                        <Pencil className="h-4 w-4 text-blue-600" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(hospital.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {hospitals.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                    No hospitals found.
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
