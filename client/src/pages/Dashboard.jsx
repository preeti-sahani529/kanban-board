import {
  useContext,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

import {
  createBoardAPI,
  getBoardsAPI,
} from "../services/boardService";

const Dashboard = () => {
  const { user, logout } =
    useContext(AuthContext);

  const navigate = useNavigate();

  const [boards, setBoards] = useState([]);

  const [boardName, setBoardName] =
    useState("");

  // logout
  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  // fetch boards
  const fetchBoards = async () => {
    try {
      const data = await getBoardsAPI(
        user.token
      );

      setBoards(data);
    } catch (error) {
      console.log(error);
    }
  };

  // create board
  const handleCreateBoard = async () => {
    if (!boardName) {
      return alert("Enter board name");
    }

    try {
      await createBoardAPI(
        { name: boardName },
        user.token
      );

      setBoardName("");

      fetchBoards();
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  useEffect(() => {
    if (user) {
      fetchBoards();
    }
  }, []);

  if (!user) {
    return <h2>Please Login</h2>;
  }

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
    
    {/* Navbar */}
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-5 flex justify-between items-center shadow-lg">
      
      <h1 className="text-4xl font-extrabold tracking-wide">
        Kanban Board
      </h1>

      <div className="flex items-center gap-5">
        
        <div className="text-right">
          <p className="text-sm opacity-80">
            Welcome
          </p>

          <h2 className="font-bold text-lg">
            {user.user.name}
          </h2>
        </div>

        <button
          onClick={handleLogout}
          className="bg-white text-indigo-600 px-5 py-2 rounded-xl font-semibold hover:scale-105 hover:bg-gray-100 transition-all duration-300 shadow-md"
        >
          Logout
        </button>
      </div>
    </div>

    {/* Main Content */}
    <div className="flex flex-col items-center px-6 py-12">
      
      {/* Create Board Card */}
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-lg border border-white/30 shadow-2xl rounded-3xl p-8">
        
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Create New Board
        </h2>

        <div className="flex flex-col md:flex-row gap-4">
          
          <input
            type="text"
            placeholder="Enter board name..."
            value={boardName}
            onChange={(e) =>
              setBoardName(e.target.value)
            }
            className="flex-1 border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
          />

          <button
            onClick={handleCreateBoard}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:scale-105 transition-all duration-300"
          >
            Create
          </button>
        </div>
      </div>

      {/* Boards Section */}
      <div className="w-full max-w-6xl mt-14">
        
        <div className="flex items-center justify-between mb-8">
          
          <h2 className="text-4xl font-extrabold text-gray-800">
            Your Boards
          </h2>

          <div className="h-1 flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 ml-6 rounded-full"></div>
        </div>

        {/* Board Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {boards.map((board) => (
            <div
              key={board._id}
              onClick={() =>
                navigate(`/board/${board._id}`)
              }
              className="group bg-white/80 backdrop-blur-lg border border-white/40 rounded-3xl p-8 shadow-xl cursor-pointer hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              
              <div className="flex items-center justify-between mb-6">
                
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg">
                  {board.name
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <span className="bg-green-100 text-green-700 text-sm px-4 py-1 rounded-full font-semibold">
                  Active
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-indigo-600 transition">
                {board.name}
              </h3>

              <p className="text-gray-500 mt-3">
                Organize your tasks and collaborate in real time.
              </p>

              <div className="mt-8 flex justify-end">
                
                <button className="text-indigo-600 font-semibold hover:underline">
                  Open Board →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
};

export default Dashboard;