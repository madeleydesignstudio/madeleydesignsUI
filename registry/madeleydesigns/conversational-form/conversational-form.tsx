"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type FormQuestion = {
  /** Field name. Also the key in the values handed to `onSubmit`. */
  name: string
  label: string
  hint?: string
  placeholder?: string
  required?: boolean
  type?: "text" | "email" | "textarea"
  /** When set, the question is a set of radios instead of a text field. */
  options?: { value: string; label: string }[]
}

type ConversationalFormProps = Omit<React.ComponentProps<"form">, "onSubmit" | "onChange"> & {
  questions: FormQuestion[]
  onSubmit?: (values: Record<string, string>) => void
  /** Fires as the answers change, with a string for every question. */
  onChange?: (values: Record<string, string>) => void
  /** The question in front, counting from 0. Leave it out and the form keeps its own place. */
  step?: number
  onStepChange?: (step: number) => void
  submitLabel?: string
}

function report(field: Element | RadioNodeList | null) {
  if (field && "reportValidity" in field && typeof field.reportValidity === "function") return field.reportValidity()
  return false
}

/**
 * One question on screen at a time, with a real form underneath. Without
 * JavaScript every question is on the page and the form still submits.
 */
function ConversationalForm({
  questions,
  onSubmit,
  onChange,
  step: stepProp,
  onStepChange,
  submitLabel = "Send",
  className,
  ...props
}: ConversationalFormProps) {
  const formRef = React.useRef<HTMLFormElement>(null)
  const moved = React.useRef(false)
  const pendingCheck = React.useRef(false)
  const [enhanced, setEnhanced] = React.useState(false)
  const [ownStep, setOwnStep] = React.useState(0)
  const step = stepProp ?? ownStep
  const setStep = (next: number) => {
    const clamped = Math.min(Math.max(next, 0), Math.max(questions.length - 1, 0))
    if (stepProp === undefined) setOwnStep(clamped)
    onStepChange?.(clamped)
  }

  function publish(form: HTMLFormElement) {
    if (!onChange) return
    const data = new FormData(form)
    const values: Record<string, string> = {}
    for (const question of questions) values[question.name] = String(data.get(question.name) ?? "")
    onChange(values)
  }

  React.useEffect(() => setEnhanced(true), [])

  function valueOf(name: string) {
    if (!formRef.current) return ""
    return String(new FormData(formRef.current).get(name) ?? "").trim()
  }

  function missing(question: FormQuestion) {
    const value = valueOf(question.name)
    if (question.required && !value) return true
    if (question.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return true
    return false
  }

  function showError(index: number) {
    const question = questions[index]
    if (!question) return
    const field = formRef.current?.elements.namedItem(question.name) ?? null
    report(field)
  }

  React.useEffect(() => {
    if (!enhanced) return
    if (!moved.current) {
      moved.current = true
      return
    }
    const field = formRef.current?.elements.namedItem(questions[step]?.name ?? "")
    const target = field instanceof RadioNodeList ? field[0] : field
    if (target instanceof HTMLElement) target.focus()
    if (pendingCheck.current) {
      pendingCheck.current = false
      showError(step)
    }
    // showError closes over the latest questions; step is the trigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enhanced, step])

  function go(next: number) {
    if (next > step && missing(questions[step])) {
      showError(step)
      return
    }
    setStep(next)
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (enhanced) {
      const index = questions.findIndex((question) => missing(question))
      if (index >= 0) {
        if (index === step) showError(step)
        else {
          pendingCheck.current = true
          setStep(index)
        }
        return
      }
    } else if (!event.currentTarget.reportValidity()) {
      return
    }
    const data = new FormData(event.currentTarget)
    const values: Record<string, string> = {}
    for (const question of questions) values[question.name] = String(data.get(question.name) ?? "")
    onSubmit?.(values)
  }

  const last = step >= questions.length - 1

  return (
    <form
      ref={formRef}
      data-slot="conversational-form"
      {...props}
      noValidate={enhanced}
      onSubmit={submit}
      onInput={(event) => {
        props.onInput?.(event)
        publish(event.currentTarget)
      }}
      onChange={(event) => publish(event.currentTarget)}
      className={cn("flex w-full flex-col gap-6", className)}
    >
      <p className="m-0 font-mono text-xs text-muted-foreground" aria-live="polite">
        {enhanced ? `${step + 1} of ${questions.length}` : `${questions.length} questions`}
      </p>
      {questions.map((question, index) => (
        <fieldset
          key={question.name}
          hidden={enhanced && index !== step}
          className="m-0 flex flex-col gap-4 border-0 p-0"
        >
          <legend className="text-2xl leading-tight font-medium tracking-[-0.02em]">{question.label}</legend>
          {question.hint && <p className="m-0 text-sm text-muted-foreground">{question.hint}</p>}
          {question.options ? (
            <div className="flex flex-col border-t border-border">
              {question.options.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 border-b border-border px-3 py-3 has-[:checked]:bg-background"
                >
                  <input
                    type="radio"
                    name={question.name}
                    value={option.value}
                    required={question.required}
                    className="accent-primary"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          ) : question.type === "textarea" ? (
            <textarea
              name={question.name}
              required={question.required}
              placeholder={question.placeholder}
              rows={4}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-[15px]"
            />
          ) : (
            <input
              type={question.type ?? "text"}
              name={question.name}
              required={question.required}
              placeholder={question.placeholder}
              autoComplete={question.type === "email" ? "email" : undefined}
              className="h-11 w-full rounded-md border border-border bg-background px-3 text-[15px]"
            />
          )}
        </fieldset>
      ))}
      <div className="flex gap-2">
        {enhanced && step > 0 && (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="cursor-pointer rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium hover:border-foreground"
          >
            Back
          </button>
        )}
        {enhanced && !last ? (
          <button
            type="button"
            onClick={() => go(step + 1)}
            className="cursor-pointer rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-deep"
          >
            Next
          </button>
        ) : (
          <button
            type="submit"
            className="cursor-pointer rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-deep"
          >
            {submitLabel}
          </button>
        )}
      </div>
    </form>
  )
}

export { ConversationalForm }
export type { ConversationalFormProps, FormQuestion }
