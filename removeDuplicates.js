// const users = [
//   { id: 1, name: "John" },
//   { id: 2, name: "Mike" },
//   { id: 1, name: "John" },
//   { id: 3, name: "Sara" },
//   { id: 2, name: "Mike" },
// ];

// const uniqueUsers = users.filter(
//   (user, index, arr) => index === arr.findIndex((e) => e.id === user.id),
// );

// console.log(uniqueUsers);

const users = [
  { id: 1, name: "jaon", age: 20 },
  { id: 2, name: "esfg", age: 10 },
  { id: 3, name: "sfd", age: 30 },
  { id: 4, name: "sdd", age: 50 },
  { id: 1, name: "jaon", age: 20 },
  { id: 2, name: "esfg", age: 10 },
];



// const uniqueItems = users.filter((user, index, arr) => {
//   return arr.findIndex((e) => e.id === user.id) === index
// });

const uniqueItmes = new Set();
const res = [];
for (const user of users) {
  if (!uniqueItmes.has(user.id)) {
    uniqueItmes.add(user.id);
    res.push(user);
  }
}
console.log(res);
