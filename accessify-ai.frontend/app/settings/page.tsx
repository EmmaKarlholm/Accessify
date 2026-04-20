import SettingsClient from "./settings-client"
import { cookies } from "next/headers"

export default async function SettingsPage() {

const cookieStore = await cookies()
const userDataCookie = cookieStore.get("userData")

const prefilledData = { username: "", fullname: "", email: "" }

if (userDataCookie) {
  try {
    const decodedValue = decodeURIComponent(userDataCookie.value)
    const parsedData = JSON.parse(decodedValue)

    prefilledData.username = parsedData.username ?? ""
    prefilledData.fullname = parsedData.fullname ?? ""
    prefilledData.email = parsedData.email ?? ""
  } catch (e) {
    console.error("userData cookie invalid", e)
  }
}

return <SettingsClient prefilledData={prefilledData}
/>
  // return (
  //   <div className="mx-auto max-w-4xl p-8">
  //     <h1 className="mb-8 text-3xl font-bold text-slate-900">User Settings</h1>

  //     <div className="space-y-8">
  //       <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
  //         <h2 className="mb-4 text-xl font-semibold">Profile Information</h2>
  //         <p className="mb-4 text-slate-500">
  //           Update your account details here.
  //         </p>
  //         <Button variant="outline">Edit Profile</Button>
  //       </section>

  //       <section className="rounded-xl border border-red-100 bg-red-50 p-6 shadow-sm">
  //         <h2 className="mb-2 text-xl font-semibold text-red-600">
  //           Danger Zone
  //         </h2>
  //         <p className="mb-6 text-slate-600">
  //           Permanently delete your account and all associated data. This action
  //           cannot be undone.
  //         </p>

  //         <Button variant="destructive" onClick={() => setIsModalOpen(true)}>
  //           Request Account Deletion
  //         </Button>
  //       </section>
  //     </div>

  //     <RequestDeletionContainer
  //       isOpen={isModalOpen}
  //       setIsOpen={setIsModalOpen}
  //     />
  //   </div>
  // )
}
