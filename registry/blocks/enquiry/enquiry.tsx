"use client"

import { useState } from "react"

import { ConversationalForm, type FormQuestion } from "@/components/ui/conversational-form"
import { ReceiptPanel, ReceiptRow, ReceiptRows, ReceiptTotal } from "@/components/ui/receipt-panel"

const questions: FormQuestion[] = [
  {
    name: "building",
    label: "What are you building?",
    required: true,
    options: [
      { value: "software", label: "Custom software" },
      { value: "site", label: "A website" },
      { value: "unsure", label: "Not sure yet" },
    ],
  },
  {
    name: "based",
    label: "Where are you based?",
    hint: "We work in the UK and remotely.",
    required: true,
    placeholder: "City, country",
  },
  {
    name: "when",
    label: "When do you need it?",
    required: true,
    options: [
      { value: "month", label: "This month" },
      { value: "quarter", label: "This quarter" },
      { value: "none", label: "No rush" },
    ],
  },
  {
    name: "email",
    label: "Where should we reply?",
    type: "email",
    required: true,
    placeholder: "you@studio.com",
  },
]

const buildingLabel: Record<string, string> = {
  software: "Custom software",
  site: "A website",
  unsure: "Not sure yet",
}

const whenLabel: Record<string, string> = {
  month: "This month",
  quarter: "This quarter",
  none: "No rush",
}

const estimate: Record<string, string> = {
  software: "£20k–£40k",
  site: "£6k–£15k",
  unsure: "After a call",
}

/** One question at a time, with the brief filling in beside it. */
export function Enquiry() {
  const [step, setStep] = useState(0)
  const [values, setValues] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  return (
    <section aria-labelledby="enquiry-title" className="grid w-full bg-background lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
      <div className="flex flex-col gap-8 p-6 md:p-12">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-mono text-xs text-muted-foreground">GET YOUR SOFTWARE</p>
          <h2 id="enquiry-title" className="m-0 text-4xl leading-none font-bold tracking-[-0.03em]">
            Tell us the work.
          </h2>
        </div>
        {sent ? (
          <p className="m-0 max-w-md text-lg leading-relaxed">
            Sent. We reply within two working days, with a date for a call.
          </p>
        ) : (
          <ConversationalForm
            className="max-w-md"
            questions={questions}
            step={step}
            onStepChange={setStep}
            onChange={setValues}
            onSubmit={() => setSent(true)}
          />
        )}
      </div>
      <ReceiptPanel title="Your brief" className="border-border max-lg:border-t lg:border-l">
        <ReceiptRows>
          <ReceiptRow
            label="Building"
            value={buildingLabel[values.building ?? ""]}
            onEdit={values.building ? () => setStep(0) : undefined}
          />
          <ReceiptRow label="Based in" value={values.based} onEdit={values.based ? () => setStep(1) : undefined} />
          <ReceiptRow
            label="Needed"
            value={whenLabel[values.when ?? ""]}
            onEdit={values.when ? () => setStep(2) : undefined}
          />
          <ReceiptRow label="Reply to" value={values.email} onEdit={values.email ? () => setStep(3) : undefined} />
        </ReceiptRows>
        <ReceiptTotal
          label="Rough estimate"
          value={estimate[values.building ?? ""] ?? "—"}
          note="A range, not a quote."
        />
      </ReceiptPanel>
    </section>
  )
}
