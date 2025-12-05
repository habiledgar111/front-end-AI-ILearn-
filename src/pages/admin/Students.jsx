import { useState } from "react";
import DataTable from "@/components/crud/DataTable";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const initialStudents = [
  { id: 1, name: "Sarah Student", email: "sarah@student.com", className: "Web Development Dasar", mentor: "John Mentor" },
  { id: 2, name: "Mike Johnson", email: "mike@student.com", className: "JavaScript Advanced", mentor: "Sarah Mentor" },
  { id: 3, name: "Anna Lee", email: "anna@student.com", className: "Python Data Science", mentor: "Bob Smith" },
  { id: 4, name: "David Kim", email: "david@student.com", className: "Web Development Dasar", mentor: "John Mentor" },
];

const classOptions = ["Web Development Dasar", "JavaScript Advanced", "Python Data Science"];

export default function AdminStudents() {
  const [students, setStudents] = useState(initialStudents);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", className: "", mentor: "" });
  const { toast } = useToast();

  const columns = [
    {
      key: "name",
      label: "Siswa",
      render: (value, item) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-mint text-foreground text-xs">
              {value?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{value}</p>
            <p className="text-xs text-muted-foreground">{item.email}</p>
          </div>
        </div>
      ),
    },
    { key: "className", label: "Kelas", render: (value) => <Badge variant="secondary">{value}</Badge> },
    { key: "mentor", label: "Mentor" },
  ];

  const handleAdd = () => {
    setEditingStudent(null);
    setFormData({ name: "", email: "", className: "", mentor: "" });
    setDialogOpen(true);
  };

  const handleEdit = (item) => {
    setEditingStudent(item);
    setFormData(item);
    setDialogOpen(true);
  };

  const handleDelete = (item) => {
    setStudents(students.filter((s) => s.id !== item.id));
    toast({ title: "Siswa berhasil dihapus" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      setStudents(students.map((s) => (s.id === editingStudent.id ? { ...formData, id: s.id } : s)));
      toast({ title: "Siswa berhasil diperbarui" });
    } else {
      setStudents([...students, { ...formData, id: Date.now() }]);
      toast({ title: "Siswa berhasil ditambahkan" });
    }
    setDialogOpen(false);
  };

  return (
    <>
      <DataTable
        title="Manajemen Siswa"
        description="Kelola data siswa dalam kelas"
        columns={columns}
        data={students}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Cari siswa..."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingStudent ? "Edit Siswa" : "Tambah Siswa"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Nama</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Kelas</Label>
              <Select value={formData.className} onValueChange={(value) => setFormData({ ...formData, className: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih kelas" />
                </SelectTrigger>
                <SelectContent>
                  {classOptions.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Mentor</Label>
              <Input
                value={formData.mentor}
                onChange={(e) => setFormData({ ...formData, mentor: e.target.value })}
                required
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">{editingStudent ? "Simpan" : "Tambah"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
