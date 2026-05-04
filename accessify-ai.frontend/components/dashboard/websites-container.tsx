import { WebsiteActionsContainer } from "./website-form-container" 
import WebsiteCard from "./website-card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { GetWebsitesResponse } from "@/lib/api/generated/models"

type WebsitesContainerProps = {
  websites: GetWebsitesResponse[]
}

export function WebsitesContainer({ websites }: WebsitesContainerProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold">My Websites</h1>
        <div className="flex items-center gap-3">
          <WebsiteActionsContainer />
          <div className="relative flex-1 lg:flex-none">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search websites" className="w-full pl-9 rounded-full lg:w-56" />
          </div>
        </div>
      </div>

      {websites.length === 0 ? (
        <p className="text-muted-foreground flex justify-center">No Search Results</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {websites.map((website) => (
            <WebsiteCard
              key={website.baseUrl}
              title={website.title}
              baseUrl={website.baseUrl}
              imageUrl={null}
            />
          ))}
        </div>
      )}
    </div>
  )
}