import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Search } from "lucide-react"

export function InventorySearch() {
  return (
    <InputGroup className="max-w-[100%] h-[60px] mx-2 rounded-xl bg-gray-100">
      <InputGroupInput placeholder="Search inventory by ID or client name..." />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">3 results</InputGroupAddon>
    </InputGroup>
  )
}
