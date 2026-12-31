const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express');
const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    branch: String!
  }

  type Query {
    students: [Student]
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, branch: String!): Student
  }
`);

let studentList = [
  { id: '1', name: 'Rohan Verma', branch: 'ECE' },
  { id: '2', name: 'Ananya Singh', branch: 'CSE' }
];

const root = {
  students: () => studentList,
  student: ({ id }) => studentList.find((s) => s.id === id),
  addStudent: ({ name, branch }) => {
    const newStudent = { id: String(studentList.length + 1), name, branch };
    studentList.push(newStudent);
    return newStudent;
  }
};

const app = express();
app.all('/graphql', createHandler({ schema, rootValue: root }));

app.listen(4000, () => {
  console.log('GraphQL API running at http://localhost:4000/graphql');
});
