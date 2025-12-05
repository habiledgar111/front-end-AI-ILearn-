import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Search, Users, BookOpen, Edit, School } from "lucide-react";

const initialClasses = [
  { id: 1, name: "Web Development Dasar", type: "Online", description: "Kelas untuk pemula web dev", students: 25, modules: 5, status: "active" },
  { id: 2, name: "JavaScript Advanced", type: "Hybrid", description: "Kelas lanjutan JavaScript", students: 15, modules: 8, status: "active" },
  { id: 3, name: "React Fundamentals", type: "Online", description: "Belajar React dari nol", students: 20, modules: 6, status: "active" },
];

export default function MentorClasses() {
  const [classes, setClasses] = useState(initialClasses);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [formData, setFormData] = useState({ name: "", type: "Online", description: "", status: "active" });
  const { toast } = useToast();

  const filteredClasses = classes.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (item) => {
    setEditingClass(item);
    setFormData(item);
    setDialogOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setClasses(classes.map((c) =>
      c.id === editingClass.id
        ? { ...c, ...formData }
        : c
    ));
    toast({ title: "Kelas berhasil diperbarui" });
    setDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Kelas Saya</h1>
          <p className="text-muted-foreground">Kelola kelas yang Anda ajar</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari kelas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredClasses.map((classItem) => (
          <Card key={classItem.id} className="border-border hover:shadow-lg transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <School className="w-6 h-6 text-primary" />
                </div>
                <Badge variant={classItem.status === "active" ? "default" : "secondary"}>
                  {classItem.status === "active" ? "Aktif" : "Tidak Aktif"}
                </Badge>
              </div>

              <h3 className="font-semibold text-lg mb-2">{classItem.name}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {classItem.description}
              </p>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {classItem.students} Siswa
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {classItem.modules} Modul
                </span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Badge variant="outline">{classItem.type}</Badge>
                <Button size="sm" variant="outline" onClick={() => handleEdit(classItem)}>
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Kelas</DialogTitle>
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
              <Label>Tipe</Label>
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
              <Button type="submit">Simpan</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
