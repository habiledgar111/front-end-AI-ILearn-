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

const initialUsers = [
  { id: 1, name: "John Admin", email: "admin@lms.com", role: "admin", status: "active" },
  { id: 2, name: "Sarah Mentor", email: "mentor@lms.com", role: "mentor", status: "active" },
  { id: 3, name: "Mike Student", email: "student@lms.com", role: "student", status: "active" },
  { id: 4, name: "Jane Doe", email: "jane@lms.com", role: "student", status: "inactive" },
  { id: 5, name: "Bob Smith", email: "bob@lms.com", role: "mentor", status: "active" },
];

export default function AdminUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", role: "student", status: "active" });
  const { toast } = useToast();

  const columns = [
    {
      key: "name",
      label: "User",
      render: (value, item) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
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
    {
      key: "role",
      label: "Role",
      render: (value) => {
        const colors = {
          admin: "bg-coral/20 text-coral border-coral/30",
          mentor: "bg-peach/20 text-peach border-peach/30",
          student: "bg-mint/20 text-mint border-mint/30",
        };
        return (
          <Badge variant="outline" className={colors[value]}>
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </Badge>
        );
      },
    },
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
    setEditingUser(null);
    setFormData({ name: "", email: "", role: "student", status: "active" });
    setDialogOpen(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData(user);
    setDialogOpen(true);
  };

  const handleDelete = (user) => {
    setUsers(users.filter((u) => u.id !== user.id));
    toast({ title: "User berhasil dihapus" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...formData, id: u.id } : u)));
      toast({ title: "User berhasil diperbarui" });
    } else {
      setUsers([...users, { ...formData, id: Date.now() }]);
      toast({ title: "User berhasil ditambahkan" });
    }
    setDialogOpen(false);
  };

  return (
    <>
      <DataTable
        title="Manajemen Users"
        description="Kelola akun admin, mentor, dan siswa"
        columns={columns}
        data={users}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Cari user..."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingUser ? "Edit User" : "Tambah User"}</DialogTitle>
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
              <Label>Role</Label>
              <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="mentor">Mentor</SelectItem>
                  <SelectItem value="student">Student</SelectItem>
                </SelectContent>
              </Select>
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
              <Button type="submit">{editingUser ? "Simpan" : "Tambah"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
