import Sidebar from "./Sidebar";
import MessageContainer from './MessageContainer'
function Home() {
  return (
    <div className="flex rounded-lg overflow-hidden bg-gray-400 bg-opacity-0 backdrop-blur-0 ">
      <Sidebar />
      <MessageContainer />
    </div>
  );
}
export default Home
