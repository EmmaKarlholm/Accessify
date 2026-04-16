import { cookies } from "next/headers"
import { UpdateUserInfoForm } from "@/app/profile/update-user-info"
import React from "react"

export default async function SettingsPage() {
    const cookieStore = await cookies();
    const userDataCookie = cookieStore.get("userData");
    const prefilledData = { username: "", fullname: "", email: "" };

    if (userDataCookie) {
        try {
            const decodedValue = decodeURIComponent(userDataCookie.value);
            const parsedData = JSON.parse(decodedValue);

            prefilledData.username = parsedData.username ?? "";
            prefilledData.fullname = parsedData.fullname ?? "";
            prefilledData.email = parsedData.email ?? "";

        } catch (e) {
            console.error("userData cookie was null", e)
        }
    }

    return (
        <>
            <div className="TODO: figure outo tailwind">
                <UpdateUserInfoForm
                    prefilledData={prefilledData}
                />
            </div>
        </>
    )
}