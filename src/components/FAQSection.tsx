import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do you work after hours?",
    answer: "Yes, we offer evening and overnight cleaning services to minimize disruption to your business operations. We understand that many commercial properties need cleaning done outside of regular business hours.",
  },
  {
    question: "How is pricing calculated?",
    answer: "Pricing is based on the size of the area, type of service required, and accessibility. We provide fast, customized quotes tailored to your specific needs. Contact us for a free estimate.",
  },
  {
    question: "Is soft washing safe for all surfaces?",
    answer: "Yes, soft washing uses low-pressure techniques and specialized cleaning solutions that are safe for delicate surfaces like stucco, painted areas, and signage while still effectively removing dirt, mold, and buildup.",
  },
  {
    question: "Are you fully insured?",
    answer: "Absolutely. We carry comprehensive general liability insurance and workers' compensation coverage. We're happy to provide certificates of insurance upon request.",
  },
  {
    question: "How often should commercial properties be cleaned?",
    answer: "It depends on your property type and foot traffic. High-traffic retail and restaurants often benefit from weekly or bi-weekly service, while offices and warehouses may need monthly maintenance. We'll help you determine the best schedule.",
  },
  {
    question: "Do you offer maintenance contracts?",
    answer: "Yes, we offer customized maintenance programs with scheduled cleaning at discounted rates. Regular maintenance keeps your property looking its best and can extend the life of your exterior surfaces.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              FAQ
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Get answers to common questions about our commercial cleaning services.
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-display font-semibold text-card-foreground hover:text-accent transition-colors py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
