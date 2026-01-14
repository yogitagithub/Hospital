"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function ManageDoctorsPage() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [specialties, setSpecialties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    const { data: doctorsData } = await supabase.from('doctors').select('*, specialties(name)').order('created_at', { ascending: false });
    const { data: specialtiesData } = await supabase.from('specialties').select('*');
    setDoctors(doctorsData || []);
    setSpecialties(specialtiesData || []);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const doctorData = {
      name: formData.get("name") as string,
      specialty_id: parseInt(formData.get("specialty_id") as string),
      experience_years: parseInt(formData.get("experience_years") as string),
      fee: parseInt(formData.get("fee") as string),
      rating: parseFloat(formData.get("rating") as string),
      image_url: formData.get("image_url") as string,
    };

    if (editingDoctor) {
      const { error } = await supabase.from('doctors').update(doctorData).eq('id', editingDoctor.id);
      if (error) toast.error("Failed to update doctor");
      else {
        toast.success("Doctor updated successfully");
        setIsDialogOpen(false);
        fetchData();
      }
    } else {
      const { error } = await supabase.from('doctors').insert([doctorData]);
      if (error) toast.error("Failed to add doctor");
      else {
        toast.success("Doctor added successfully");
        setIsDialogOpen(false);
        fetchData();
      }
    }
  }

  async function handleDelete(id: number) {
    if (confirm("Are you sure you want to delete this doctor?")) {
      const { error } = await supabase.from('doctors').delete().eq('id', id);
      if (error) toast.error("Failed to delete doctor");
      else {
        toast.success("Doctor deleted successfully");
        fetchData();
      }
    }
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Doctors</h1>
          <p className="text-gray-500">Add, edit or remove doctors from the platform.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) setEditingDoctor(null);
        }}>
          <DialogTrigger asChild>
            <Button className="bg-[#11799B] hover:bg-[#004E69]">
              <Plus className="mr-2 h-4 w-4" /> Add Doctor
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingDoctor ? "Edit Doctor" : "Add New Doctor"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" defaultValue={editingDoctor?.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialty_id">Specialty</Label>
                <Select name="specialty_id" defaultValue={editingDoctor?.specialty_id?.toString()}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    {specialties.map((s) => (
                      <SelectItem key={s.id} value={s.id.toString()}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="experience_years">Experience (Years)</Label>
                  <Input id="experience_years" name="experience_years" type="number" defaultValue={editingDoctor?.experience_years} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fee">Consultation Fee</Label>
                  <Input id="fee" name="fee" type="number" defaultValue={editingDoctor?.fee} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="rating">Rating (0-5)</Label>
                <Input id="rating" name="rating" type="number" step="0.1" min="0" max="5" defaultValue={editingDoctor?.rating} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_url">Image URL</Label>
                <Input id="image_url" name="image_url" defaultValue={editingDoctor?.image_url} placeholder="https://..." />
              </div>
              <Button type="submit" className="w-full bg-[#11799B] hover:bg-[#004E69]">
                {editingDoctor ? "Update Doctor" : "Save Doctor"}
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
                <TableHead>Doctor</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Fee</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {doctors.map((doctor) => (
                <TableRow key={doctor.id}>
                  <TableCell className="font-medium">{doctor.name}</TableCell>
                  <TableCell>{doctor.specialties?.name}</TableCell>
                  <TableCell>{doctor.experience_years} Years</TableCell>
                  <TableCell>Rs. {doctor.fee}</TableCell>
                  <TableCell>{doctor.rating}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => {
                        setEditingDoctor(doctor);
                        setIsDialogOpen(true);
                      }}>
                        <Pencil className="h-4 w-4 text-blue-600" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(doctor.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {doctors.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                    No doctors found.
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
