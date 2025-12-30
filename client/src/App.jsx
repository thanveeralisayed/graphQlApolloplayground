import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";

const GET_USERSBY_ID = gql`
   query GetUserById($id: ID!) {
  getUserById(id: $id) {
    name,
  }
}
 `;

const CREATE_USER = gql`
mutation CreateUser($name: String!, $age: Int!, $isMarried: Boolean) {
  createUser(name: $name, age: $age, isMarried: $isMarried) {
    id,
    name,
    age,
    isMarried
  }
}`

function App() {

  const { loading, error, data } = useQuery(GET_USERSBY_ID, { variables: { id: 3 } });
  const [createUser] = useMutation(CREATE_USER);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;

  console.log(data);

  const handleCreateUser = async () => {
    const name = document.getElementById("nameInput").value;
    const age = parseInt(document.getElementById("ageInput").value);
    const isMarried = document.getElementById("isMarriedInput").checked;

    await createUser({variables: {name, age, isMarried}});
  }

  return (
    <>
    <div>
      <input type="text" placeholder="Name" id="nameInput" />
      <input type="number" placeholder="Age" id="ageInput" />
      <input type="checkbox" id="isMarriedInput" /> Married
      <button onClick={handleCreateUser}>Create User</button>
    </div>

      <h1>Users List</h1>
      <ul>
        <li key={data.getUserById.id}>
          Name: {data.getUserById.name}, Age: {data.getUserById.age}, Married: {data.getUserById.isMarried ? "Yes" : "No"}
        </li>
      </ul>
    </>
  )
}

export default App
