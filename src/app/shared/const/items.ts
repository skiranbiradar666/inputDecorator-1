import { Iitems } from "../models/items";

export const items : Array<Iitems> =  [
  {
    title: 'Learn Angular Fundamentals',
    content: 'Angular is a powerful front-end framework developed by Google. It helps you build dynamic, single-page applications using components, modules, services, and dependency injection.'
  },
  {
    title: 'Understand Components',
    content: 'Components are the building blocks of Angular applications. Each component controls a part of the UI and consists of a TypeScript class, an HTML template, and a CSS style.'
  },
  {
    title: 'Use @Input Decorator',
    content: 'The @Input decorator allows data to flow from a parent component to a child component. It is commonly used to make reusable and configurable components.'
  },
  {
    title: 'Data Binding in Angular',
    content: 'Angular supports one-way and two-way data binding. Interpolation, property binding, event binding, and ngModel help synchronize data between the template and the component.'
  },
  {
    title: 'Build a Todo Application',
    content: 'Creating a todo application is a great way to practice Angular concepts like ngFor, ngIf, services, forms, and component communication.'
  },
  {
    title: 'Work with Forms',
    content: 'Angular provides template-driven forms using FormsModule and reactive forms using ReactiveFormsModule. Forms help capture and validate user input efficiently.'
  }
];
