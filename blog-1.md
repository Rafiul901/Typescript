How Pick and Omit Prevent Code Duplication in TypeScript 

Introduction: In TypeScript 'pick' and 'omit' is really good method to keep code clean and reusable if we need small part of them.

For example:

interface User {
    id: number;
    name: string;
    email: string;
    password: string;
}
type NewUser = Pick<User, "id" | "name">;

{
    id: number;
    name: string;
}

type PrivateUser = Omit<User, "password">;

{
    id: number;
    name: string;
    email: string;
}

Conclusion: Pick and Omit helps to reduce duplication and improve maintainability. These helps us to follow the DRY principle properly.