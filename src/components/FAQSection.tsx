import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does a full detail take?",
    answer: "A full interior and exterior detail typically takes 3-5 hours depending on the size and condition of your vehicle. Paint correction and ceramic coating services may take longer.",
  },
  {
    question: "Do you offer mobile detailing?",
    answer: "Yes! We offer convenient mobile detailing services. We come to your home, office, or any location with our fully equipped mobile setup. All we need is access to a power outlet.",
  },
  {
    question: "How is pricing calculated?",
    answer: "Pricing is based on vehicle size, condition, and the services you choose. We offer packages ranging from basic wash and wax to full paint correction and ceramic coating. Contact us for a free quote.",
  },
  {
    question: "What products do you use?",
    answer: "We exclusively use premium, professional-grade products from trusted brands. Our products are safe for all paint types and include eco-friendly options.",
  },
  {
    question: "How long does ceramic coating last?",
    answer: "Our professional ceramic coatings provide protection for 2-5+ years depending on the package you choose. We also offer maintenance programs to extend the life of your coating.",
  },
  {
    question: "Do you offer any guarantees?",
    answer: "Absolutely. We stand behind our work with a 100% satisfaction guarantee. If you're not completely happy with any service, we'll make it right.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              FAQ
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Get answers to common questions about our auto detailing services.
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
                <AccordionTrigger className="text-left font-display font-semibold text-card-foreground hover:text-primary transition-colors py-5">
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
