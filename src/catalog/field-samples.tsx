import { useState } from "react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const priorities = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
]
const senders = [
  { value: "support", label: "Support <support@example.com>" },
  { value: "billing", label: "Billing and account questions <billing@example.com>" },
  { value: "avi", label: "Avi Adler <avi@example.com>" },
]

/** A small form: the select and the text area beside an Input, so their looks can be compared. */
export function FieldsDemo() {
  const [priority, setPriority] = useState<string | null>(null)
  const [sender, setSender] = useState<string | null>("support")
  const field = "flex flex-col gap-1 text-sm font-medium"
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <label className={field}>
        Subject
        <Input placeholder="Input" />
      </label>
      <div className={field}>
        <span id="priority">Priority</span>
        <Select items={priorities} value={priority} onValueChange={setPriority}>
          <SelectTrigger aria-labelledby="priority" className="w-full">
            <SelectValue placeholder="Pick one" />
          </SelectTrigger>
          <SelectContent>
            {priorities.map((p) => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className={field}>
        <span id="sender">From</span>
        <Select items={senders} value={sender} onValueChange={setSender}>
          <SelectTrigger aria-labelledby="sender" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Shared</SelectLabel>
              {senders.slice(0, 2).map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
            </SelectGroup>
            <SelectSeparator />
            <SelectItem value="avi">Avi Adler &lt;avi@example.com&gt;</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <label className={field}>
        Message
        <Textarea placeholder="Textarea" />
      </label>
      <div className="flex items-center gap-2">
        <Select items={priorities} defaultValue="normal" disabled>
          <SelectTrigger aria-label="Disabled select" size="sm" className="shrink-0"><SelectValue /></SelectTrigger>
        </Select>
        <Textarea aria-label="Disabled text area" disabled defaultValue="Disabled" />
      </div>
    </div>
  )
}
