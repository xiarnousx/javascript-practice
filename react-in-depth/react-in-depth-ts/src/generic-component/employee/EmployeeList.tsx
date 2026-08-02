import "../app.css";
import { type Employee } from "../types";
import { EmployeeCard } from "./EmployeeCard";
import { Paginable } from "../paginate/paginable";

const EMPLOYEES: Employee[] = [
  { name: "Harvey Specter", title: "Senior Partner" },
  { name: "Mike Ross", title: "Associate" },
  { name: "Louis Litt", title: "Partner" },
  { name: "Rachel Zane", title: "Associate" },
  { name: "Donna Paulsen", title: "Legal Secretary" },
  { name: "Jessica Pearson", title: "Managing Partner" },
  { name: "Katrina Bennett", title: "Associate" },
];

export function EmployeeList() {
    return (
        <>
            <h1>Cast of Character</h1>
            <Paginable className="employee-list" items={EMPLOYEES} Renderer={EmployeeCard} />
        </>
    )
}