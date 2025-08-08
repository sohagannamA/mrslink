import Linklist from "./components/Linklist";
import AboutME from "./components/About";

export default function App() {
  return (
    <div className="px-[5%] md:px-[20%] py-[5%]">
      <AboutME/>
      <Linklist />
    </div>
  );
}
