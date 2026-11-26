import { atlag, Students } from "./students"
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap';
import'./style.css';

const student = new Students("Józsi",5)

const students = [
  new Students("A", 1),
  new Students("B", 2),
  new Students("C", 3),
  new Students("D", 4),
  new Students("E", 5)
]

console.log(atlag(students))


const app = document.getElementById('app');
app.textContent = new Date().toLocaleDateString();
app.textContent += student;
