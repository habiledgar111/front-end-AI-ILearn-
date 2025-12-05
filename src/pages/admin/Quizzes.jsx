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

const initialQuizzes = [
  { id: 1, title: "Quiz Web Development Dasar", description: "Uji pemahaman web dev dasar", className: "Web Development Dasar", questions: 20, duration: 30, status: "active" },
  { id: 2, title: "Quiz HTML & CSS", description: "Test HTML dan CSS", className: "Web Development Dasar", questions: 25, duration: 45, status: "active" },
  { id: 3, title: "Quiz JavaScript", description: "Evaluasi JavaScript", className: "JavaScript Advanced", questions: 30, duration: 60, status: "draft" },
];

export default function AdminQuizzes() {
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState(null);
  const [formData, setFormData] = useState({
    title: "", description: "", className: "", questions: 10, duration: 30, status: "draft"
  });
  const { toast } = useToast();

  const columns = [
    { key: "title", label: "Judul Quiz" },
    { key: "className", label: "Kelas", render: (value) => <Badge variant="secondary">{value}</Badge> },
    { key: "questions", label: "Jumlah Soal", render: (value) => `${value} soal` },
    { key: "duration", label: "Durasi", render: (value) => `${value} menit` },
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
    setEditingQuiz(null);
    setFormData({ title: "", description: "", className: "", questions: 10, duration: 30, status: "draft" });
    setDialogOpen(true);
  };

  const handleEdit = (item) => {
    setEditingQuiz(item);
    setFormData(item);
    setDialogOpen(true);
  };

  const handleDelete = (item) => {
    setQuizzes(quizzes.filter((q) => q.id !== item.id));
    toast({ title: "Quiz berhasil dihapus" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingQuiz) {
      setQuizzes(quizzes.map((q) => (q.id === editingQuiz.id ? { ...formData, id: q.id } : q)));
      toast({ title: "Quiz berhasil diperbarui" });
    } else {
      setQuizzes([...quizzes, { ...formData, id: Date.now() }]);
      toast({ title: "Quiz berhasil ditambahkan" });
    }
    setDialogOpen(false);
  };

  return (
    <>
      <DataTable
        title="Manajemen Quiz"
        description="Kelola quiz untuk siswa"
        columns={columns}
        data={quizzes}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Cari quiz..."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingQuiz ? "Edit Quiz" : "Tambah Quiz"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Judul Quiz</Label>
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
                <Label>Jumlah Soal</Label>
                <Input
                  type="number"
                  min="1"
                  value={formData.questions}
                  onChange={(e) => setFormData({ ...formData, questions: parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label>Durasi (menit)</Label>
                <Input
                  type="number"
                  min="1"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                />
              </div>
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
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">{editingQuiz ? "Simpan" : "Tambah"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
