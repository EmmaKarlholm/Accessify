import Image from "next/image";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "../ui/button";

type WebsiteCardProps = {
    id: string,
    title: string,
    baseUrl: string,
    imageUrl?: string | null,
    dashboardHref: string
}

export default function WebsiteCard({
    title,
    baseUrl,
    imageUrl,
    //dashboardHref,
}: WebsiteCardProps) {
    return (
      <Card className="flex min-h-88 w-full max-w-68 flex-col rounded-xl">
        <CardHeader className="space-y-1 pb-2">
          <CardTitle className="text-lg0 line-clamp-1"></CardTitle>
          <p className="truncate text-sm text-muted-foreground">{baseUrl}</p>
        </CardHeader>

        <CardContent>
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 24rem"
              src={imageUrl ?? "/images/websitecard_placeholder.png"}
              alt="placeholder"
            />
          </div>
        </CardContent>

        <CardFooter className="mt-auto justify-end rounded-b-[inherit] bg-transparent">
          {/* TODO: Make this navigate to website dashboard*/}
          <Button className="w-40 rounded-2xl">View Dashboard</Button>
        </CardFooter>
      </Card>
    )
}