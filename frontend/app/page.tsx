// frontend/app/page.tsx
import FileUpload from "@/components/FileUpload";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-4">📚 aiBook PDF Summarizer</h1>
      <FileUpload />
    </main>
  );
}
