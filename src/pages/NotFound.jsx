import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-primary mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Halaman yang Anda cari tidak ditemukan
        </p>
        <Link to="/login">
          <Button>
            <Home className="w-4 h-4 mr-2" />
            Kembali ke Login
          </Button>
        </Link>
      </div>
    </div>
  );
}
