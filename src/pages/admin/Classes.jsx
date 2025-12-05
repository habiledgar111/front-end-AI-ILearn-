import { useState } from "react";
import DataTable from "@/components/crud/DataTable";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const initialClasses = [
  { id: 1, name: "Web Development Dasar", type: "Online", description: "Kelas untuk pemula web dev", mentor: "John Mentor", modules: 5, students: 25, status: "active" },
  { id: 2, name: "JavaScript Advanced", type: "Hybrid", description: "Kelas lanjutan JavaScript", mentor: "Sarah Mentor", modules: 8, students: 15, status: "active" },
  { id: 3, name: "Python Data Science", type: "Offline", description: "Belajar data science dengan Python", mentor: "Bob Smith", modules: 10, students: 20, status: "inactive" },
];

export default function AdminClasses() {
  const [classes, setClasses] = useState(initialClasses);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [formData, setFormData] = useState({
    name: "", type: "Online", description: "", mentor: "", status: "active"
  });
  const { toast } = useToast();

  const columns = [
    { key: "name", label: "Nama Kelas" },
    {
      key: "type",
      label: "Tipe",
      render: (value) => {
        const colors = {
          Online: "bg-mint/20 text-mint border-mint/30",
          Offline: "bg-coral/20 text-coral border-coral/30",
          Hybrid: "bg-peach/20 text-peach border-peach/30",
        };
        return <Badge variant="outline" className={colors[value]}>{value}</Badge>;
      },
    },
    { key: "mentor", label: "Mentor" },
    { key: "modules", label: "Modul", render: (value) => `${value} modul` },
    { key: "students", label: "Siswa", render: (value) => `${value} siswa` },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <Badge variant={value === "active" ? "default" : "secondary"}>
          {value === "active" ? "Aktif" : "Tidak Aktif"}
        </Badge>
      ),
    },
  ];

  const handleAdd = () => {
    setEditingClass(null);
    setFormData({ name: "", type: "Online", description: "", mentor: "", status: "active" });
    setDialogOpen(true);
  };

  const handleEdit = (item) => {
    setEditingClass(item);
    setFormData(item);
    setDialogOpen(true);
  };

  const handleDelete = (item) => {
    setClasses(classes.filter((c) => c.id !== item.id));
    toast({ title: "Kelas berhasil dihapus" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingClass) {
      setClasses(classes.map((c) => (c.id === editingClass.id ? { ...formData, id: c.id, modules: c.modules, students: c.students } : c)));
      toast({ title: "Kelas berhasil diperbarui" });
    } else {
      setClasses([...classes, { ...formData, id: Date.now(), modules: 0, students: 0 }]);
      toast({ title: "Kelas berhasil ditambahkan" });
    }
    setDialogOpen(false);
  };

  return (
    <>
      <DataTable
        title="Manajemen Kelas"
        description="Kelola data kelas pembelajaran"
        columns={columns}
        data={classes}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Cari kelas..."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingClass ? "Edit Kelas" : "Tambah Kelas"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Nama Kelas</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Tipe Kelas</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Online">Online</SelectItem>
                  <SelectItem value="Offline">Offline</SelectItem>
                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Deskripsi</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Mentor</Label>
              <Input
                value={formData.mentor}
                onChange={(e) => setFormData({ ...formData, mentor: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Aktif</SelectItem>
                  <SelectItem value="inactive">Tidak Aktif</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">{editingClass ? "Simpan" : "Tambah"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
