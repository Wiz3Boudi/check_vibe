import { useFetch } from "./useFetch";
import { useAuth } from "../contexts/Auth";

export function useProfile(userId) {
  const { user } = useAuth();
  const { data, handleData, isLoading, ...rest } = useFetch(`users/${userId}`, {
    enabled: !!userId,
  });

  const isOwner = !!user && String(user.id) === String(userId);
  return { isLoading, profile: data, setProfile: handleData, isOwner, ...rest };
}
