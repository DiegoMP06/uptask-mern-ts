import Tabs from "@/components/profile/Tabs";
import { Outlet } from "react-router";


export default function ProfileLayout() {
    return (
        <>
            <Tabs />

            <Outlet />
        </>
    )
}
