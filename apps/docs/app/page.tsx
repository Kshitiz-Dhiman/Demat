import { Button } from "@demat/ui/button";

const Home = () => {
  return (
    <div className="p-4">
      <h1 className="
text-3xl font-bold mb-4
      " >Button Component</h1>
      <Button className="bg-blue-500 py-2 px-4 rounded" appName="Demo App">Click Me</Button>
    </div>
  );
};
export default Home;
