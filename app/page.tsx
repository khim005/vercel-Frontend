export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  // Await the params Promise
  const { lang } = await params;
  const isNP = lang === "np";

  return (
    <section className="text-center py-24">
      <h1 className="text-4xl font-bold">
        {isNP ? "नमस्ते, खिम 👋" : "Hi, I'm Khim..👋"}
      </h1>

      <p className="mt-4 text-lg">
        {isNP ? "फ्रन्टएन्ड डेभलपर" : "Frontend Developer"}
      </p>
    </section>
  );
}