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

const initialModules = [
  { id: 1, title: "Pengenalan Web Development", description: "Dasar-dasar web development", className: "Web Development Dasar", materials: 5, order: 1, status: "active" },
  { id: 2, title: "HTML Fundamental", description: "Struktur dasar HTML", className: "Web Development Dasar", materials: 8, order: 2, status: "active" },
  { id: 3, title: "CSS Styling", description: "Mendesain dengan CSS", className: "Web Development Dasar", materials: 10, order: 3, status: "draft" },
  { id: 4, title: "JavaScript Basics", description: "Dasar pemrograman JS", className: "JavaScript Advanced", materials: 12, order: 1, status: "active" },
];

export default function AdminModules() {
  const [modules, setModules] = useState(initialModules);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingModule, setEditingModule] = useState(null);
  const [formData, setFormData] = useState({
    title: "", description: "", className: "", materials: 0, order: 1, status: "draft"
  });
  const { toast } = useToast();

  const columns = [
    { key: "title", label: "Judul Modul" },
    { key: "className", label: "Kelas", render: (value) => <Badge variant="secondary">{value}</Badge> },
    { key: "materials", label: "Materi", render: (value) => `${value} materi` },
    { key: "order", label: "Urutan" },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <Badge variant={value === "active" ? "default" : "outline"}>
          {value === "active" ? "Aktif" : "Draft"}
        </Badge>
      ),
    },
  ];

  const handleAdd = () => {
    setEditingModule(null);
    setFormData({ title: "", description: "", className: "", materials: 0, order: 1, status: "draft" });
    setDialogOpen(true);
  };

  const handleEdit = (item) => {
    setEditingModule(item);
    setFormData(item);
    setDialogOpen(true);
  };

  const handleDelete = (item) => {
    setModules(modules.filter((m) => m.id !== item.id));
    toast({ title: "Modul berhasil dihapus" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingModule) {
      setModules(modules.map((m) => (m.id === editingModule.id ? { ...formData, id: m.id } : m)));
      toast({ title: "Modul berhasil diperbarui" });
    } else {
      setModules([...modules, { ...formData, id: Date.now() }]);
      toast({ title: "Modul berhasil ditambahkan" });
    }
    setDialogOpen(false);
  };

  return (
    <>
      <DataTable
        title="Manajemen Modul"
        description="Kelola modul pembelajaran"
        columns={columns}
        data={modules}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Cari modul..."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingModule ? "Edit Modul" : "Tambah Modul"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Judul Modul</Label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Deskripsi</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                  <SelectItem value="Python Data Science">Python Data Science</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Urutan</Label>
                <Input
                  type="number"
                  min="1"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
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
                    <SelectItem value="draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Upload PDF</Label>
              <Input type="file" accept=".pdf" />
            </div>
            <div className="space-y-2">
              <Label>Link Referensi</Label>
              <Input placeholder="https://..." />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">{editingModule ? "Simpan" : "Tambah"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
