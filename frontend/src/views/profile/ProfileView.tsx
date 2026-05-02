import LoadingMessage from "@/components/LoadingMessage"
import ProfileForm from "@/components/profile/ProfileForm"
import useAuth from "@/hooks/useAuth"

export default function ProfileView() {
    const { user, isLoading } = useAuth()

    if (isLoading) return <LoadingMessage />

    if (user) return <ProfileForm user={user} />
}
