"use client";

import { Accordion } from "szym-ui";

const items = [
  { title: "What do you print on?", content: "Uncoated 300 gsm cotton paper, cut by hand after drying." },
  { title: "How long does an order take?", content: "Most prints ship within five working days." },
  { title: "Can I return a print?", content: "Yes, within 30 days if it is still in its sleeve." },
];

export default function AccordionDemo() {
  return (
    <Accordion.Root className="max-w-md" defaultValue={["0"]}>
      {items.map((item, index) => (
        <Accordion.Item key={item.title} value={String(index)}>
          <Accordion.Trigger level={2}>{item.title}</Accordion.Trigger>
          <Accordion.Content>{item.content}</Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
