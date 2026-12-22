export type PersonalProfile = {
  id: string;
  firstName: string;
  displayName: string;
  content: string[];
};

// Keep each person's future content in their own profile entry.
// Add actual content to the matching `content` array when it is provided.
export const profiles: PersonalProfile[] = [
  {
    id: "pradeep-bula",
    firstName: "Paru",
    displayName: "Pradeep Bula",
    content: [],
  },
  {
    id: "bhavesh-joshi",
    firstName: "Bhadve",
    displayName: "Bhavesh Joshi",
    content: [],
  },
  {
    id: "mahendra-choudhary",
    firstName: "Kaluram",
    displayName: "Mahendra Choudhary",
    content: [],
  },
  {
    id: "abhishek",
    firstName: "Abhishek",
    displayName: "Abhishek",
    content: [],
  },
  {
    id: "khushi-jain",
    firstName: "Bhabi",
    displayName: "Khushi Jain",
    content: [],
  },
  { id: "piti-jain", firstName: "Piti", displayName: "Piti Jain", content: [] },
  {
    id: "deepika-agrawal",
    firstName: "Lala",
    displayName: "Deepika Agrawal",
    content: [],
  },
];

export function findProfileByFirstName(
  value: string,
): PersonalProfile | undefined {
  const normalizedName = value.trim().toLocaleLowerCase();
  if (!normalizedName) return undefined;

  return profiles.find(
    (profile) => profile.firstName.toLocaleLowerCase() === normalizedName,
  );
}
