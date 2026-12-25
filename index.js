// const user = fetch('https://jsonplaceholder.typicode.com/posts/1')

// console.log(user);
// const res = user.then((response) => response.json());
// console.log(res);

// const result = res.then(data => console.log(data));

// console.log('start')
// const post = fetch('https://jsonplaceholder.typicode.com/posts/1')
// .then(res => res.json())
// .then(result => console.log("result:----->", result))
// console.log('Postdata---->', post);
// console.log('End')

async function fetchUsers() {
    try{
        const users = await fetch("https://jsonplaceholder.typicode.com/users/1");

  console.log("User--->", users);
  const data = await users.json();
  console.log("data--->", data);
    } catch(Error){
        console.log('err:--->', Error);
        
    }
  
}

fetchUsers();
