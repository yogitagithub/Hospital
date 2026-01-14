"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function ManageSpecialtiesPage() {
  const [specialties, setSpecialties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSpecialty, setEditingSpecialty] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    const { data } = await supabase.from('specialties').select('*').order('name');
    setSpecialties(data || []);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const specialtyData = {
      name: formData.get("name") as string,
    };

    if (editingSpecialty) {
      const { error } = await supabase.from('specialties').update(specialtyData).eq('id', editingSpecialty.id);
      if (error) toast.error("Failed to update specialty");
      else {
        toast.success("Specialty updated successfully");
        setIsDialogOpen(false);
        fetchData();
      }
    } else {
      const { error } = await supabase.from('specialties').insert([specialtyData]);
      if (error) toast.error("Failed to add specialty");
      else {
        toast.success("Specialty added successfully");
        setIsDialogOpen(false);
        fetchData();
      }
    }
  }

  async function handleDelete(id: number) {
    if (confirm("Are you sure you want to delete this specialty? Note: This may fail if doctors are linked to it.")) {
      const { error } = await supabase.from('specialties').delete().eq('id', id);
      if (error) toast.error("Failed to delete specialty. Ensure no doctors are linked to it.");
      else {
        toast.success("Specialty deleted successfully");
        fetchData();
      }
    }
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Specialties</h1>
          <p className="text-gray-500">Manage medical specialties used for doctor categorization.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) setEditingSpecialty(null);
        }}>
          <DialogTrigger asChild>
            <Button className="bg-[#11799B] hover:bg-[#004E69]">
              <Plus className="mr-2 h-4 w-4" /> Add Specialty
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingSpecialty ? "Edit Specialty" : "Add New Specialty"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Specialty Name</Label>
                <Input id="name" name="name" defaultValue={editingSpecialty?.name} required />
              </div>
              <Button type="submit" className="w-full bg-[#11799B] hover:bg-[#004E69]">
                {editingSpecialty ? "Update Specialty" : "Save Specialty"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden max-w-2xl">
        {loading ? (
          <div className="flex items-center justify-center p-12">
            <Loader2 className="h-8 w-8 animate-spin text-[#11799B]" />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Specialty Name</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {specialties.map((specialty) => (
                <TableRow key={specialty.id}>
                  <TableCell className="font-medium">{specialty.name}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => {
                        setEditingSpecialty(specialty);
                        setIsDialogOpen(true);
                      }}>
                        <Pencil className="h-4 w-4 text-blue-600" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(specialty.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {specialties.length === 0 && (
                <TableRow>
                  <TableCell colSpan={2} className="text-center py-8 text-gray-500">
                    No specialties found.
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
