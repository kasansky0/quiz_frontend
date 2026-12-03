type Section = {
  heading: string;
  paragraphs: string[];
};

export default function LegalDocument({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: Section[];
}) {
  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-10 text-neutral-800">
      <div className="mx-auto max-w-3xl">
        <a
          href="/"
          className="inline-block text-sm font-semibold text-green-700 hover:underline"
        >
          ← Netaprep
        </a>

        <article className="mt-6 rounded-2xl border border-neutral-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-950">
            {title}
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Last updated: {updated}
          </p>

          <p className="mt-6 text-sm leading-7 text-neutral-700">
            {intro}
          </p>

          <div className="mt-8 space-y-8">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-semibold text-neutral-950">
                  {section.heading}
                </h2>

                <div className="mt-2 space-y-3">
                  {section.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-sm leading-7 text-neutral-700"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 border-t border-neutral-200 pt-6 text-sm text-neutral-600">
            Questions? Contact{" "}
            <a
              href="mailto:info@netaprep.com"
              className="font-semibold text-green-700 hover:underline"
            >
              info@netaprep.com
            </a>
          </div>
        </article>

        <p className="mt-6 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} Netaprep. All rights reserved.
        </p>
      </div>
    </main>
  );
}
