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
  { id: 1, name: "Sarah Student", email: "sarah@student.com", className: "Web Development Dasar", progress: 75 },
  { id: 2, name: "Mike Johnson", email: "mike@student.com", className: "JavaScript Advanced", progress: 60 },
  { id: 3, name: "Anna Lee", email: "anna@student.com", className: "Web Development Dasar", progress: 90 },
  { id: 4, name: "David Kim", email: "david@student.com", className: "React Fundamentals", progress: 45 },
];

export default function MentorStudents() {
  const [students, setStudents] = useState(initialStudents);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", className: "" });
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
    {
      key: "progress",
      label: "Progress",
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${value}%` }} />
          </div>
          <span className="text-sm">{value}%</span>
        </div>
      ),
    },
  ];

  const handleAdd = () => {
    setEditingStudent(null);
    setFormData({ name: "", email: "", className: "" });
    setDialogOpen(true);
  };

  const handleEdit = (item) => {
    setEditingStudent(item);
    setFormData(item);
    setDialogOpen(true);
  };

  const handleDelete = (item) => {
    setStudents(students.filter((s) => s.id !== item.id));
    toast({ title: "Siswa berhasil dihapus dari kelas" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      setStudents(students.map((s) => (s.id === editingStudent.id ? { ...formData, id: s.id, progress: s.progress } : s)));
      toast({ title: "Data siswa berhasil diperbarui" });
    } else {
      setStudents([...students, { ...formData, id: Date.now(), progress: 0 }]);
      toast({ title: "Siswa berhasil ditambahkan" });
    }
    setDialogOpen(false);
  };

  return (
    <>
      <DataTable
        title="Siswa Saya"
        description="Kelola siswa di kelas Anda"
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
                  <SelectItem value="Web Development Dasar">Web Development Dasar</SelectItem>
                  <SelectItem value="JavaScript Advanced">JavaScript Advanced</SelectItem>
                  <SelectItem value="React Fundamentals">React Fundamentals</SelectItem>
                </SelectContent>
              </Select>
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
