import { ApolloServer } from '@apollo/server'
import { startStandaloneServer } from '@apollo/server/standalone'

const users = [
    {
        "id": 1,
        "name": "Arjun Nair",
        "age": 29,
        "isMarried": false
    },
    {
        "id": 2,
        "name": "Sarah Miller",
        "age": 34,
        "isMarried": true
    },
    {
        "id": 3,
        "name": "Wei Chen",
        "age": 23,
        "isMarried": false
    },
    {
        "id": 4,
        "name": "Priya Patel",
        "age": 45,
        "isMarried": true
    },
    {
        "id": 5,
        "name": "David Johnson",
        "age": 31,
        "isMarried": false
    },
    {
        "id": 6,
        "name": "Emily Davis",
        "age": 27,
        "isMarried": true
    }
];

const typeDefs = `
    type Query {
        getUsers: [User]
        getUserById(id: ID!): User
    }

    type Mutation {
        createUser(
            name: String!, 
            age: Int!, 
            isMarried: Boolean): User
    }

    type User {
        id: ID
        name: String
        age: Int
        isMarried: Boolean
    }
`;


const resolvers = {
    Query: {
        getUsers: () => {
            return users;
        },
        getUserById: (parent, args) => {
            const id = args.id;
            return users.find(user => user.id === parseInt(id));        
        }
    },
    Mutation: {
        createUser:(parent, args) => {
            const {name, age, isMarried} = args;
            const newUser = {
                id: (users.length + 1).toString(),
                name,
                age,
                isMarried
            };
            users.push(newUser);
            return newUser;
        }

    }
}

const server = new ApolloServer({
    typeDefs, resolvers
});

const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
})


console.log(`Server running at : ${url}`)




