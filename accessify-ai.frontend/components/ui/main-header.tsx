import Image from "next/image"

export default function MainHeader() {
    return (
        <header className="h-24 w-full flex items-center justify-between px-18 [background:radial-gradient(circle,#FBFFF6_14%,#B8C2AF_100%)]">
            <Image src="/images/brand/logo.png" alt="Accessify Logotype" width={206} height={50} />
            <Image src="/images/icons/profile-icon.png" alt="Accessify Logotype" width={50} height={50} />
        </header>
    );   
}