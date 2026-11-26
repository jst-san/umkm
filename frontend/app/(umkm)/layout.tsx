import Tabs from "./components/Tabs";

export default function UmkmLayout({children}:{children:React.ReactNode}) {
    return <>
    {children}
    <Tabs />
    </>
}