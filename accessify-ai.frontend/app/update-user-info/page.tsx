import { cookies } from "next/headers"
// import { UpdateUserInfoForm } from "@/components/user/update-user-info-form"
import React from "react"

export default async function SettingsPage() {
    const cookieStore = await cookies();
    const userDataCookie = cookieStore.get("userData");
    let firstData = { username: "", fullname: "" };

    if (userDataCookie) {
        try {
            const decodedValue = decodeURIComponent(userDataCookie.value);
            const parsedData = JSON.parse(decodedValue);

            if (parsedData.username) {
                firstData.username = parsedData.username;
            } else {
                firstData.username = "";
            }

            if (parsedData.fullname) {
                firstData.fullname = parsedData.fullname;
            } else {
                firstData.fullname = "";
            }
        } catch (e) {
            console.error("userData cookie was null", e)
        }
    }

    return (
        <>
            <div className="TODO: figure outo tailwind">
                {/* <UpdateUserInfoForm
                    firstData={firstData}
                /> */}
            </div>
        </>
    )
}