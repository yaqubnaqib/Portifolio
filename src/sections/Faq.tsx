import SectionHeading from "@/components/heading/SectionHeading";
import { FAQ } from "@/data/content";

/**
 * Visible FAQ. The same questions feed the FAQPage JSON-LD and llms.txt, so the
 * answers search engines and AI assistants quote always match what is on the page.
 */
export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 lg:px-16 dark:bg-[#262626]"
    >
      <SectionHeading
        id="faq-heading"
        prefix="Frequently asked"
        title="Questions"
        decoration="FAQ"
      />
      <div className="max-w-3xl mx-auto mt-16 space-y-3">
        {FAQ.map((item) => (
          <details
            key={item.question}
            className="group rounded-xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-[#1f1f1f] dark:ring-white/10"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-base sm:text-lg font-medium text-[#2a2a2a] dark:text-[#ADD6E8] [&::-webkit-details-marker]:hidden">
              <h3 className="font-medium">{item.question}</h3>
              <span
                className="shrink-0 text-xl text-[#2f6f8a] dark:text-[#9cd5ee] transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="px-5 pb-5 leading-7 text-[#4a4a4a] dark:text-[#c8c8c8]">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
