"use client";

import { SparklesIcon, ClockIcon, ShieldCheckIcon, BlocksIcon, BotIcon } from "lucide-react";
import { Container } from "../ui/Container";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Badge } from "../ui/Badge";

const HOME_FAQS = [
  {
    icon: SparklesIcon,
    question: "What makes FAYVION AI different from other agencies?",
    answer: "We don't just build software; we engineer enterprise solutions. Our unique combination of AI modeling, deep RPA automation expertise, and modern web frameworks allows us to solve complex bottlenecks that standard dev shops simply can't handle."
  },
  {
    icon: ClockIcon,
    question: "How long does a custom ERP or Automation project take?",
    answer: "Project timelines vary strictly by scope. A targeted RPA bot implementation might take 3-4 weeks, whereas a comprehensive multi-module custom ERP system generally spans 3 to 6 months of focused development."
  },
  {
    icon: ShieldCheckIcon,
    question: "Do you provide ongoing support after deployment?",
    answer: "Absolutely. We offer dedicated SLA support packages for all enterprise deployments, including bug fixes, security patches, Server management, and iterative feature development."
  },
  {
    icon: BlocksIcon,
    question: "Will you integrate with our existing legacy systems?",
    answer: "Yes. Legacy system modernization and integration is one of our core competencies. We frequently build bridges between modern cloud infrastructure and older, localized architectures without requiring a full halt to your current operations."
  },
  {
    icon: BotIcon,
    question: "Can you build custom AI models for our specific use case?",
    answer: "Yes. We specialize in developing fine-tuned LLMs, custom retrieval-augmented generation (RAG) pipelines, and proprietary computer vision models tailored exactly to your unique business data and operational needs."
  }
];

export function FAQSection() {
  return (
    <section className="section-padding bg-obsidian">
      <div className="w-full px-4 md:px-8 mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          <Badge variant="dim" className="mb-4">Common Questions</Badge>
          <h2 className="text-h2 font-display font-semibold text-text-high">
            Everything you need to know.
          </h2>
        </div>
        
        <Accordion type="multiple" className="w-full glass-card p-6 md:p-8 border-border-dim rounded-2xl shadow-xl shadow-primary/5" defaultValue={["item-1"]}>
          {HOME_FAQS.map((item, index) => (
            <AccordionItem key={index} value={`item-${index + 1}`}>
              <AccordionTrigger className="justify-start [&>svg]:order-first hover:no-underline">
                <span className="flex items-center gap-4 text-left">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-accent-orange/10 border border-accent-orange/20 text-accent-orange">
                    <item.icon className="size-5" />
                  </div>
                  <span>{item.question}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pl-14">
                  {item.answer}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
