import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Search, Clock, FileQuestion, Play, History, Trophy, CheckCircle, XCircle } from "lucide-react";

const quizzes = [
  {
    id: 1,
    title: "Quiz Web Development Dasar",
    description: "Uji pemahaman Anda tentang dasar-dasar web development",
    className: "Web Design",
    questions: 20,
    duration: "30 menit",
    status: "available",
    score: null,
  },
  {
    id: 2,
    title: "Quiz HTML & CSS",
    description: "Test pengetahuan HTML dan CSS Anda",
    className: "HTML Basics",
    questions: 25,
    duration: "45 menit",
    status: "completed",
    score: 85,
  },
  {
    id: 3,
    title: "Quiz JavaScript Fundamentals",
    description: "Evaluasi pemahaman JavaScript dasar",
    className: "JavaScript Fundamentals",
    questions: 30,
    duration: "60 menit",
    status: "available",
    score: null,
  },
];

const quizHistory = [
  { id: 1, quizTitle: "Quiz HTML & CSS", date: "2024-01-15", score: 85, total: 25, correct: 21 },
  { id: 2, quizTitle: "Quiz Web Development Dasar", date: "2024-01-10", score: 75, total: 20, correct: 15 },
  { id: 3, quizTitle: "Quiz CSS Styling", date: "2024-01-05", score: 90, total: 15, correct: 14 },
];

export default function StudentQuiz() {
  const [search, setSearch] = useState("");
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizFinished, setQuizFinished] = useState(false);

  const sampleQuestions = [
    {
      id: 1,
      question: "Apa kepanjangan dari HTML?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language",
      ],
      correct: 0,
    },
    {
      id: 2,
      question: "CSS digunakan untuk?",
      options: [
        "Membuat struktur halaman",
        "Styling tampilan halaman",
        "Membuat interaksi",
        "Menyimpan data",
      ],
      correct: 1,
    },
    {
      id: 3,
      question: "Manakah yang bukan merupakan JavaScript framework?",
      options: ["React", "Angular", "Vue", "Bootstrap"],
      correct: 3,
    },
  ];

  const filteredQuizzes = quizzes.filter(
    (quiz) =>
      quiz.title.toLowerCase().includes(search.toLowerCase()) ||
      quiz.className.toLowerCase().includes(search.toLowerCase())
  );

  const handleStartQuiz = () => {
    setShowQuiz(true);
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setQuizFinished(false);
  };

  const handleSelectAnswer = (questionId, answerIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }));
  };

  const handleFinishQuiz = () => {
    setQuizFinished(true);
  };

  const calculateScore = () => {
    let correct = 0;
    sampleQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) {
        correct++;
      }
    });
    return {
      correct,
      total: sampleQuestions.length,
      percentage: Math.round((correct / sampleQuestions.length) * 100),
    };
  };

  if (showQuiz && !quizFinished) {
    const question = sampleQuestions[currentQuestion];
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Card className="border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="secondary">
                Soal {currentQuestion + 1} dari {sampleQuestions.length}
              </Badge>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                29:45
              </div>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden mt-4">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / sampleQuestions.length) * 100}%` }}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <h2 className="text-xl font-semibold">{question.question}</h2>
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(question.id, index)}
                  className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                    selectedAnswers[question.id] === index
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <span className="font-medium mr-3">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                </button>
              ))}
            </div>
            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={() => setCurrentQuestion((prev) => prev - 1)}
                disabled={currentQuestion === 0}
              >
                Sebelumnya
              </Button>
              {currentQuestion === sampleQuestions.length - 1 ? (
                <Button onClick={handleFinishQuiz}>Selesai</Button>
              ) : (
                <Button onClick={() => setCurrentQuestion((prev) => prev + 1)}>
                  Selanjutnya
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (quizFinished) {
    const score = calculateScore();
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="border-border text-center">
          <CardContent className="py-12">
            <div className="w-24 h-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <Trophy className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Quiz Selesai!</h2>
            <p className="text-muted-foreground mb-6">
              Anda telah menyelesaikan quiz
            </p>
            <div className="text-5xl font-bold text-primary mb-2">
              {score.percentage}%
            </div>
            <p className="text-muted-foreground">
              {score.correct} dari {score.total} soal benar
            </p>
            <div className="flex justify-center gap-4 mt-8">
              <Button variant="outline" onClick={() => setShowQuiz(false)}>
                Kembali
              </Button>
              <Button onClick={handleStartQuiz}>Coba Lagi</Button>
            </div>
          </CardContent>
        </Card>

        {/* Review Answers */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Review Jawaban</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {sampleQuestions.map((q, index) => {
              const isCorrect = selectedAnswers[q.id] === q.correct;
              return (
                <div key={q.id} className="p-4 rounded-lg bg-secondary/50">
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-mint flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-medium mb-2">
                        {index + 1}. {q.question}
                      </p>
                      <p className="text-sm">
                        Jawaban Anda:{" "}
                        <span className={isCorrect ? "text-mint" : "text-destructive"}>
                          {q.options[selectedAnswers[q.id]]}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-mint mt-1">
                          Jawaban Benar: {q.options[q.correct]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Quiz</h1>
          <p className="text-muted-foreground">Uji pemahaman Anda dengan mengerjakan quiz</p>
        </div>
        <div className="flex gap-2">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Cari quiz..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <History className="w-4 h-4 mr-2" />
                Riwayat
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Riwayat Quiz</DialogTitle>
                <DialogDescription>
                  Lihat riwayat pengerjaan quiz Anda
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3 mt-4">
                {quizHistory.map((history) => (
                  <div
                    key={history.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                  >
                    <div>
                      <p className="font-medium">{history.quizTitle}</p>
                      <p className="text-sm text-muted-foreground">{history.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">{history.score}%</p>
                      <p className="text-xs text-muted-foreground">
                        {history.correct}/{history.total} benar
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredQuizzes.map((quiz) => (
          <Card key={quiz.id} className="border-border hover:shadow-lg transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-coral-bg rounded-xl flex items-center justify-center">
                  <FileQuestion className="w-6 h-6 text-coral" />
                </div>
                {quiz.score !== null ? (
                  <Badge className="bg-mint/20 text-mint border-mint/30">
                    Skor: {quiz.score}%
                  </Badge>
                ) : (
                  <Badge variant="secondary">Tersedia</Badge>
                )}
              </div>

              <h3 className="font-semibold text-lg mb-1">{quiz.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {quiz.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <FileQuestion className="w-3 h-3" />
                  {quiz.questions} Soal
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {quiz.duration}
                </span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Badge variant="outline">{quiz.className}</Badge>
                <Button size="sm" onClick={handleStartQuiz}>
                  <Play className="w-4 h-4 mr-1" />
                  {quiz.score !== null ? "Ulang" : "Mulai"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
