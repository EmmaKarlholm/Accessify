import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getSeverityClass = (severity: string | undefined) => {
  const baseClasses =
    "rounded-full px-3 py-1 text-sm font-medium inline-block w-24 text-center capitalize"

  const impactStyles = {
    critical: "bg-[#FADBD8] text-[#78281F]",
    serious: "bg-[#FDEBD0] text-[#7E5109]",
    moderate: "bg-[#FCF3CF] text-[#7D6608]",
    minor: "bg-[#D5F5E3] text-[#145A32]",
  } as const

  type ImpactType = keyof typeof impactStyles
  const style =
    severity && severity in impactStyles
      ? impactStyles[severity as ImpactType]
      : "bg-gray-100 text-gray-800"

  return `${baseClasses} ${style}`
}
