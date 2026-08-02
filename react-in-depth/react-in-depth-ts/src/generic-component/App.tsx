import { EmployeeList } from "./employee/EmployeeList";
import "./app.css";
import { HighscoreList } from "./score/HighscoreList";

export default function App() {
    return (
        <main>
            <EmployeeList />
            <HighscoreList />
        </main>
    )
}