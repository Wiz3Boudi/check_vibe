import { useState } from "react";
import { useParams } from "react-router-dom";
import { Share, Pen, Plus } from "lucide-react";
import styled from "styled-components";
import Avatar from "../components/Avatar";
import EditProfile from "../components/UI/EditProfile";
import { useAuth } from "../contexts/Auth";
import { useProfile } from "../hooks/useProfile";
import { Icons } from "../data/icons";
import { ViewProfileImage } from "../components/UI/ViewProfileImage";

export default function Profile() {
  const { userId } = useParams();
  const { onUserAuthenticate } = useAuth();
  const { profile, setProfile, refresh, error, isOwner, isLoading } =
    useProfile(userId);
  const [isEditOpen, setEditOpen] = useState(false);
  const [isViewOpen, setViewOpen] = useState(false);
  const [category, setCategory] = useState(Icons[0]?.id);

  const openEdit = () => setEditOpen(true);
  const closeEdit = () => setEditOpen(false);
  const handleView = () => setViewOpen((prev) => !prev);

  const handleSave = (updated) => {
    setProfile((prev) => ({ ...prev, ...updated }));
    if (isOwner) onUserAuthenticate?.((prev) => ({ ...prev, ...updated }));
  };

  if (isLoading) {
    return (
      <Container>
        <img loading="lazy" src="/assets/hold-on.gif" alt="Loading..." />
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Error>{error}</Error>
        <RetryButton type="button" onClick={refresh}>
          Retry
        </RetryButton>
      </Container>
    );
  }

  if (!profile)
    return (
      <Container>
        <h3>User not found.</h3>
      </Container>
    );

  const stats = [
    { label: "POSTS", value: profile.postsCount },
    { label: "FOLLOWERS", value: profile.followersCount },
    { label: "FOLLOWING", value: profile.followingCount },
  ];

  return (
    <Container>
      {isViewOpen && (
        <ViewProfileImage url={profile.avatarUrl} handleClose={handleView} />
      )}
      {isOwner && isEditOpen && (
        <EditProfile
          info={profile}
          handleClose={closeEdit}
          userHandleClick={handleSave}
          src={profile?.avatarUrl}
        />
      )}

      <AvatarSection>
        <Avatar
          src={profile?.avatarUrl}
          alt={profile.name}
          handleClose={handleView}
        >
          {isOwner && (
            <AddButton
              type="button"
              onClick={openEdit}
              aria-label="Change photo"
            >
              <Plus size={16} />
            </AddButton>
          )}
        </Avatar>
      </AvatarSection>

      <UserInfo>
        <Name>{profile.name}</Name>
        <Username>{profile.username}</Username>
        <Bio>{profile.bio}</Bio>
      </UserInfo>

      <Connections>
        {stats.map(({ label, value }) => (
          <StatBox key={label}>
            <StatCount>{(value ?? 0).toLocaleString()}</StatCount>
            <StatLabel>{label}</StatLabel>
          </StatBox>
        ))}
      </Connections>

      <ProfileOptions>
        {isOwner && (
          <OptionButton type="button" onClick={openEdit}>
            <Pen size={18} /> <span>Edit Profile</span>
          </OptionButton>
        )}
        <OptionButton type="button">
          <Share size={18} /> <span>Share Profile</span>
        </OptionButton>
      </ProfileOptions>

      <PostsSection>
        <CategoryTabs>
          {Icons.map((item) => (
            <TabButton
              key={item.id}
              type="button"
              $active={item.id === category}
              onClick={() => setCategory(item.id)}
            >
              <item.icon />
            </TabButton>
          ))}
        </CategoryTabs>
      </PostsSection>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;

  @media (min-width: 768px) {
    background-color: white;
    padding-top: 1rem;
  }
`;

const AvatarSection = styled.div`
  position: relative;
`;
const Error = styled.p`
  color: #eba2a2;
`;
const RetryButton = styled.button`
  padding: 5px 15px;
  color: red;
  background-color: #fdcece;
  backdrop-filter: blur(4px);
  border-radius: 10px;
  border: 1px solid red;
  cursor: pointer;
`;

const AddButton = styled.button`
  position: absolute;
  bottom: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary, #8a2be2);
  color: white;
  border: 2px solid white;
  border-radius: 50%;
  padding: 4px;
  cursor: pointer;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 4px;
`;

const Name = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #111111;
  margin: 0;
`;

const Username = styled.span`
  color: var(--primary, #8a2be2);
  font-size: 0.95rem;
  font-weight: 500;
`;

const Bio = styled.p`
  font-size: 0.9rem;
  color: #555555;
  margin: 4px 0 0;
  max-width: 90%;
`;

const Connections = styled.div`
  display: flex;
  justify-content: space-around;
  width: 85%;
`;

const StatBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
`;

const StatCount = styled.span`
  font-size: 1.1rem;
  font-weight: 700;
  color: #111111;
`;

const StatLabel = styled.span`
  font-size: 0.8rem;
  color: #777777;
  font-weight: 500;
`;

const ProfileOptions = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  width: 90%;
`;

const OptionButton = styled.button`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 20px;
  border: 1px solid var(--border-color, #e0e0e0);
  background-color: white;
  color: var(--primary, #8a2be2);
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;

  &:hover {
    background-color: #f9f9f9;
  }
`;

const PostsSection = styled.div`
  width: 100%;
`;

const CategoryTabs = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  border-bottom: 1px solid #e0e0e0;
`;

const TabButton = styled.button`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background: none;
  border: none;
  padding: 10px 0;
  cursor: pointer;
  color: ${(props) => (props.$active ? "var(--primary, #8a2be2)" : "#888888")};
  border-bottom: 2px solid
    ${(props) => (props.$active ? "var(--primary, #8a2be2)" : "transparent")};
  transition: all 0.2s ease;
`;
