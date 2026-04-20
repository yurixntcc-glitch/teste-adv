export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-4 px-6 py-10">
      <h1 className="text-3xl font-semibold">JurisFlow</h1>
      <p className="text-slate-600">Base técnica inicial criada a partir do workspace documental.</p>
      <ul className="list-disc pl-6 text-slate-700">
        <li>Next.js + TypeScript</li>
        <li>Tailwind configurado</li>
        <li>Prisma com schema inicial</li>
      </ul>
    </main>
  );
}
