import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, BookOpen, Clock, FileText, Download, ExternalLink, CheckCircle, Circle, Play } from "lucide-react";

const moduleData = {
  id: 1,
  title: "Pengenalan Web Development",
  description: "Memahami dasar-dasar web development dan teknologi yang digunakan dalam pembuatan website modern.",
  className: "Web Design",
  mentor: "John Mentor",
  duration: "2 jam",
  materials: [
    { id: 1, title: "Apa itu Web Development?", type: "text", completed: true, duration: "10 min" },
    { id: 2, title: "Sejarah Internet dan Web", type: "text", completed: true, duration: "15 min" },
    { id: 3, title: "Frontend vs Backend", type: "video", completed: true, duration: "20 min" },
    { id: 4, title: "Tools yang Digunakan", type: "text", completed: false, duration: "15 min" },
    { id: 5, title: "Setup Environment", type: "video", completed: false, duration: "30 min" },
  ],
  references: [
    { title: "MDN Web Docs", url: "https://developer.mozilla.org" },
    { title: "W3Schools", url: "https://www.w3schools.com" },
  ],
  pdfUrl: "#",
};

export default function StudentModuleDetail() {
  const { id } = useParams();
  const [selectedMaterial, setSelectedMaterial] = useState(moduleData.materials[0]);

  const completedCount = moduleData.materials.filter((m) => m.completed).length;
  const progress = Math.round((completedCount / moduleData.materials.length) * 100);

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link
        to="/student/modules"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Modul
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <Badge variant="secondary" className="mb-2">{moduleData.className}</Badge>
          <h1 className="text-2xl font-bold mb-2">{moduleData.title}</h1>
          <p className="text-muted-foreground">{moduleData.description}</p>
          <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              {moduleData.materials.length} Materi
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {moduleData.duration}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          <Link to={`/student/modules/${id}/soal`}>
            <Button size="sm">
              <BookOpen className="w-4 h-4 mr-2" />
              Kerjakan Soal
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Material List */}
        <div className="lg:col-span-1">
          <Card className="border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Daftar Materi</CardTitle>
                <span className="text-sm text-muted-foreground">{progress}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden mt-2">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {moduleData.materials.map((material) => (
                <button
                  key={material.id}
                  onClick={() => setSelectedMaterial(material)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                    selectedMaterial?.id === material.id
                      ? "bg-primary/10 border border-primary/30"
                      : "hover:bg-accent"
                  }`}
                >
                  {material.completed ? (
                    <CheckCircle className="w-5 h-5 text-mint flex-shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{material.title}</p>
                    <p className="text-xs text-muted-foreground">{material.duration}</p>
                  </div>
                  {material.type === "video" && (
                    <Play className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              ))}
            </CardContent>
          </Card>

          {/* References */}
          <Card className="border-border mt-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Referensi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {moduleData.references.map((ref, index) => (
                <a
                  key={index}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors group"
                >
                  <span className="text-sm font-medium">{ref.title}</span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                </a>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-2">
          <Card className="border-border min-h-[500px]">
            <CardContent className="p-6">
              {selectedMaterial ? (
                <div>
                  <h2 className="text-xl font-semibold mb-4">{selectedMaterial.title}</h2>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
                      incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
                      exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <p className="text-muted-foreground mt-4">
                      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu 
                      fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in 
                      culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                    <div className="bg-secondary/50 p-4 rounded-lg mt-6">
                      <h4 className="font-medium mb-2">Poin Penting:</h4>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Web development terdiri dari frontend dan backend</li>
                        <li>Frontend berfokus pada tampilan dan interaksi user</li>
                        <li>Backend menangani logika bisnis dan database</li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex justify-end mt-6 pt-4 border-t border-border">
                    <Button>
                      {selectedMaterial.completed ? "Baca Ulang" : "Tandai Selesai"}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  Pilih materi untuk mulai belajar
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
