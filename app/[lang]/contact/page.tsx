export default async function Contact({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isNP = lang === "np";

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-6">
        {isNP ? "मेरो सम्पर्क गर्नुहोस्" : "Contact Me"}
      </h1>
      <form className="space-y-4">
        <input className="w-full border p-3 rounded" placeholder={isNP ? "नाम" : "Name"} />
        <input className="w-full border p-3 rounded" placeholder={isNP ? "इमेल" : "Email"} />
        <textarea className="w-full border p-3 rounded" placeholder={isNP ? "सन्देश" : "Message"} />
        <button className="bg-blue-600 text-white px-6 py-3 rounded">
          {isNP ? "पठाउनुहोस" : "Send"}
        </button>
      </form>
    </div>
  );
}