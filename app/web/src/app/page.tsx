import FileUpload from "@/components/FileUpload";

const highlights = [
  {
    title: "Fast summaries",
    body: "Chunk-based pdf ingestion, preflight validation, and streaming-friendly responses keep latency below 1s for 5-page files.",
  },
  {
    title: "Secure uploads",
    body: "Files are stored transiently, cleaned after processing, and the API never persists raw documents.",
  },
  {
    title: "AI orchestration",
    body: "Express seats between the UI and the Ollama model so you can swap LLM providers without redeploying the frontend.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white md:px-12">
      <section className="mx-auto flex max-w-5xl flex-col gap-10 rounded-3xl bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-900/40 p-10 shadow-2xl shadow-slate-900/50">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-sky-400">
            aiBook · production-grade DevOps stack
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Upload PDFs, let AI read them, and capture structured notes in seconds.
          </h1>
          <p className="text-lg text-slate-300">
            Developer-first dashboard for high-trust teams. Drop in your documentation,
            glossy product brief, or research article and get a concise story with clearly
            marked takeaways.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-sm shadow-slate-900/30">
            <p className="text-xs uppercase tracking-wider text-slate-400">
              Workflow
            </p>
            <h3 className="mt-2 text-2xl font-semibold">Upload → Summarize → Store</h3>
            <p className="mt-3 text-sm text-slate-200">
              The SPA hits an Express API, which streams documents to a FastAPI LLM engine
              hosted alongside Ollama. Summaries are routed back to the browser in JSON,
              ready for note-taking.
            </p>
          </article>
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-sky-600/20 to-indigo-700/20 p-4 shadow-lg shadow-sky-900/30"
            >
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-3 text-sm text-slate-200">{item.body}</p>
            </article>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-900/60 p-8 shadow-inner shadow-slate-900/70">
          <FileUpload />
        </div>
      </section>
    </main>
  );
}
