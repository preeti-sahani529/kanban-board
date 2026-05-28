import { Draggable } from "@hello-pangea/dnd";

const ListColumn = ({
  list,
  tasks,
  onCreateTask,
  onDeleteTask,
  onEditTask,
  onAssignTask,
}) => {
 
return (
  <div className="w-[360px] min-h-[520px] bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-5 shadow-2xl">
    
    {/* Header */}
    <div className="flex justify-between items-center mb-6">
      
      <div className="flex items-center gap-3">
        
        <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl shadow-sm">
          {list.title === "Todo"
            ? "📋"
            : list.title ===
              "In Progress"
            ? "⏳"
            : "✅"}
        </div>

        <h2 className="text-3xl font-bold text-gray-800">
          {list.title}
        </h2>
      </div>

      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-lg">
        {tasks.length}
      </div>
    </div>

    {/* Add Task Button */}
    <button
      onClick={() =>
        onCreateTask(list)
      }
      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 text-white py-4 rounded-2xl font-bold text-xl shadow-lg hover:scale-[1.02] transition-all duration-300 mb-7"
    >
      + Add Task
    </button>

    {/* Tasks */}
    <div className="space-y-8">
      
      {tasks.map((task, index) => (
        <Draggable
          draggableId={task._id}
          index={index}
          key={task._id}
        >
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.draggableProps}
              {...provided.dragHandleProps}
              style={{
                ...provided
                  .draggableProps
                  .style,
              }}
              className="bg-white rounded-3xl p-5 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 min-h-[50px] flex flex-col justify-between"
            >
              
              {/* Top */}
              <div>
                
                <div className="flex justify-between items-start">
                  
                  <h4 className="font-extrabold text-2xl text-gray-800 leading-snug">
                    {task.title}
                  </h4>

                  <button className="text-gray-400 hover:text-gray-600 text-2xl">
                    ⋮
                  </button>
                </div>

                {/* Description */}
                <p className="text-gray-500 text-base mt-4 leading-relaxed">
                  {task.description ||
                    "No description"}
                </p>

                {/* Due Date */}
                {task.dueDate && (
                  <div className="mt-4 flex items-center gap-2 text-blue-600 font-semibold text-base">
                    
                    <span>
                      📅
                    </span>

                    <span>
                      Due:{" "}
                      {new Date(
                        task.dueDate
                      ).toLocaleDateString()}
                    </span>
                  </div>
                )}

                {/* Assigned User */}
                {task.assignedTo && (
                  <div className="mt-4 flex items-center gap-3">
                    
                    <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold shadow-md">
                      {task.assignedTo.name
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <p className="text-lg font-medium text-gray-700">
                      {task.assignedTo.name}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom */}
              <div className="mt-6">
                
                {/* Status */}
                <div className="mb-5">
                  
                  <span className="bg-green-100 text-green-700 text-sm px-4 py-2 rounded-full font-semibold">
                    Active
                  </span>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  
                  <button
                    onClick={() =>
                      onEditTask(task)
                    }
                    className="bg-yellow-400 hover:bg-yellow-500 text-white py-3 rounded-2xl font-bold transition shadow-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      onAssignTask(task)
                    }
                    className="bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-2xl font-bold transition shadow-sm"
                  >
                    Assign
                  </button>

                  <button
                    onClick={() =>
                      onDeleteTask(
                        task._id
                      )
                    }
                    className="col-span-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-2xl font-bold transition shadow-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}
        </Draggable>
      ))}

      {/* Empty State */}
      {tasks.length === 0 && (
        <div className="bg-white/70 border border-dashed border-gray-300 rounded-3xl h-[220px] flex items-center justify-center text-gray-400 text-xl font-medium">
          No tasks yet
        </div>
      )}
    </div>
  </div>
);

};

export default ListColumn;