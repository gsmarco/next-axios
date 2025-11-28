import axios from "axios";

export const client = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com/todos",
});

export interface ResponseAPI {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}
