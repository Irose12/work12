const profile = {
  name: "Sam",
  contact: { email: "sam@example.com" },
  roles: ["editor", "reviewer"],
};
const {
  name,
  contact: { email }
} = profile;

console.log(name);
console.log(email);
const phone = profile.contact?.phone ?? "no phone";

console.log(phone);
const updatedProfile = {
  ...profile,
  name: "Samuel"
};

console.log(updatedProfile);
console.log(profile);
const updatedRoles = [...profile.roles, "admin"];

console.log(updatedRoles);


console.log(profile.roles);