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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const initialQuestions = [
  { id: 1, question: "Apa kepanjangan dari HTML?", module: "HTML Fundamental", optionA: "Hyper Text Markup Language", optionB: "High Tech Modern Language", optionC: "Hyper Transfer Markup Language", optionD: "Home Tool Markup Language", correct: "A" },
  { id: 2, question: "CSS digunakan untuk?", module: "CSS Styling", optionA: "Membuat struktur halaman", optionB: "Styling tampilan halaman", optionC: "Membuat interaksi", optionD: "Menyimpan data", correct: "B" },
  { id: 3, question: "JavaScript adalah bahasa?", module: "JavaScript Basics", optionA: "Markup", optionB: "Styling", optionC: "Programming", optionD: "Database", correct: "C" },
];

export default function AdminQuestions() {
  const [questions, setQuestions] = useState(initialQuestions);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    question: "", module: "", optionA: "", optionB: "", optionC: "", optionD: "", correct: "A"
  });
  const { toast } = useToast();

  const columns = [
    { key: "question", label: "Pertanyaan", render: (value) => <span className="line-clamp-2">{value}</span> },
    { key: "module", label: "Sub-Modul", render: (value) => <Badge variant="secondary">{value}</Badge> },
    { key: "correct", label: "Jawaban", render: (value) => <Badge variant="outline">Opsi {value}</Badge> },
  ];

  const handleAdd = () => {
    setEditingQuestion(null);
    setFormData({ question: "", module: "", optionA: "", optionB: "", optionC: "", optionD: "", correct: "A" });
    setDialogOpen(true);
  };

  const handleEdit = (item) => {
    setEditingQuestion(item);
    setFormData(item);
    setDialogOpen(true);
  };

  const handleDelete = (item) => {
    setQuestions(questions.filter((q) => q.id !== item.id));
    toast({ title: "Soal berhasil dihapus" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingQuestion) {
      setQuestions(questions.map((q) => (q.id === editingQuestion.id ? { ...formData, id: q.id } : q)));
      toast({ title: "Soal berhasil diperbarui" });
    } else {
      setQuestions([...questions, { ...formData, id: Date.now() }]);
      toast({ title: "Soal berhasil ditambahkan" });
    }
    setDialogOpen(false);
  };

  return (
    <>
      <DataTable
        title="Manajemen Soal"
        description="Kelola soal pilihan ganda per sub-materi"
        columns={columns}
        data={questions}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Cari soal..."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingQuestion ? "Edit Soal" : "Tambah Soal"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Sub-Modul</Label>
              <Select value={formData.module} onValueChange={(value) => setFormData({ ...formData, module: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih sub-modul" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="HTML Fundamental">HTML Fundamental</SelectItem>
                  <SelectItem value="CSS Styling">CSS Styling</SelectItem>
                  <SelectItem value="JavaScript Basics">JavaScript Basics</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Pertanyaan</Label>
              <Textarea
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Upload Gambar (Opsional)</Label>
              <Input type="file" accept="image/*" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Opsi A</Label>
                <Input
                  value={formData.optionA}
                  onChange={(e) => setFormData({ ...formData, optionA: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Opsi B</Label>
                <Input
                  value={formData.optionB}
                  onChange={(e) => setFormData({ ...formData, optionB: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Opsi C</Label>
                <Input
                  value={formData.optionC}
                  onChange={(e) => setFormData({ ...formData, optionC: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Opsi D</Label>
                <Input
                  value={formData.optionD}
                  onChange={(e) => setFormData({ ...formData, optionD: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Jawaban Benar</Label>
              <RadioGroup value={formData.correct} onValueChange={(value) => setFormData({ ...formData, correct: value })}>
                <div className="flex gap-4">
                  {["A", "B", "C", "D"].map((opt) => (
                    <div key={opt} className="flex items-center space-x-2">
                      <RadioGroupItem value={opt} id={`option-${opt}`} />
                      <Label htmlFor={`option-${opt}`}>{opt}</Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">{editingQuestion ? "Simpan" : "Tambah"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
