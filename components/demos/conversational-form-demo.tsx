"use client"

import { useState } from "react"

import { ConversationalForm, type FormQuestion } from "@/registry/madeleydesigns/conversational-form/conversational-form"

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
      { value: "rush", label: "No rush" },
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

const labels: Record<string, string> = {
  software: "Custom software",
  site: "A website",
  unsure: "Not sure yet",
  month: "This month",
  quarter: "This quarter",
  rush: "No rush",
}

export default function ConversationalFormDemo() {
  const [sent, setSent] = useState<Record<string, string> | null>(null)
  if (sent) {
    return (
      <div className="flex w-full max-w-md flex-col gap-4">
        <p className="m-0 text-lg font-medium">Sent. We have this.</p>
        <dl className="m-0 border-t border-border">
          {questions.map((question) => (
            <div key={question.name} className="flex justify-between gap-4 border-b border-border py-2.5 text-sm">
              <dt className="text-muted-foreground">{question.label}</dt>
              <dd className="m-0 text-right">{labels[sent[question.name]] ?? sent[question.name]}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => setSent(null)}
          className="cursor-pointer self-start text-sm text-primary-text underline-offset-4 hover:underline"
        >
          Start again
        </button>
      </div>
    )
  }
  return (
    <ConversationalForm questions={questions} onSubmit={setSent} className="max-w-md" />
  )
}
