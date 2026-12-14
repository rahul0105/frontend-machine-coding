// import Counter from "./problems/Counter";
// import Todo from "./problems/Todo";
import "./App.css";
// import { Accordion, type AccordionItem } from "./problems/Accordion";
import { SearchList } from "./components/SearchList";

// const accordionData: AccordionItem[] = [
//   {
//     id: "item-1",
//     title: "What is React?",
//     content:
//       "React is a JavaScript library for building user interfaces using reusable components.",
//   },
//   {
//     id: "item-2",
//     title: "Why use TypeScript?",
//     content:
//       "TypeScript adds static typing to JavaScript, helping catch bugs early and improving code autocomplete.",
//   },
//   {
//     id: "item-3",
//     title: "How does Tailwind CSS work?",
//     content:
//       "Tailwind CSS is a utility-first CSS framework that lets you style elements directly in your markup.",
//   },
// ];

function App() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-4 text-xl font-bold text-gray-900">
        Search with debounce hook
      </h1>
      {/* <Accordion items={accordionData} /> */}
      <SearchList />
    </main>
  );
}

export default App;
