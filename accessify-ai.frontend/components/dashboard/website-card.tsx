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
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <p>{baseUrl}</p>
            </CardHeader>

            <CardContent>
                <Image src={imageUrl ?? "/images/websitecard_placeholder.png"} alt="placeholder" width={150} height={60}/>
            </CardContent>

            <CardFooter>
                {/* TODO: Make this navigate to website dashboard*/}
                <Button >View Dashboard</Button>
            </CardFooter>
        </Card>
    );
}