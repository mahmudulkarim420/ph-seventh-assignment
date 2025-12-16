import React from 'react';
import { FiCalendar } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { HiCheck } from 'react-icons/hi';

const Ticket = ({
  tickets,
  resolvedTickets,
  handleTicketClick,
  handleCompleteTicket,
  handleRemoveResolvedTicket,
}) => {
  const inProgressTasks = tickets.filter(
    (ticket) => ticket.status === 'In Progress'
  );

  return (
    <div className="max-w-6xl mx-auto px-4 my-12 grid grid-cols-1 md:grid-cols-12 gap-6">
      <div className="md:col-span-9">
        <h2 className="text-[#001931] text-[20px] font-semibold mb-4">
          Customer Tickets
        </h2>

        {tickets.length === 0 ? (
          <p className="text-center text-gray-500 text-xl mt-8">
            No Tickets Available
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="bg-white rounded-lg shadow-md p-4 flex flex-col gap-3 cursor-pointer 
               hover:shadow-xl hover:scale-105 transition-all duration-300"
                onClick={() => {
                  toast.success('Ticket in progress!');
                  handleTicketClick(ticket.id);
                }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-gray-800 font-semibold">
                      {ticket.title}
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {ticket.description}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center whitespace-nowrap text-xs font-medium px-2 py-1 rounded-full ${
                      ticket.status === 'Open'
                        ? 'bg-green-100 text-green-700'
                        : ticket.status === 'In Progress'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    <span
                      className={`w-3 h-3 rounded-full mr-1 ${
                        ticket.status === 'Open'
                          ? 'bg-green-500'
                          : ticket.status === 'In Progress'
                          ? 'bg-yellow-500'
                          : 'bg-gray-400'
                      }`}
                    ></span>
                    {ticket.status}
                  </span>
                </div>

                <div className="flex justify-between items-center text-sm mt-2 flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-gray-500">{ticket.id}</span>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        ticket.priority === 'HIGH PRIORITY'
                          ? 'text-red-500'
                          : ticket.priority === 'MEDIUM PRIORITY'
                          ? 'text-yellow-500'
                          : ticket.priority === 'LOW PRIORITY'
                          ? 'text-blue-500'
                          : 'text-gray-700'
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <span>{ticket.customer}</span>
                    <span className="flex items-center gap-1">
                      <FiCalendar className="text-gray-400" />{' '}
                      {ticket.createdAt}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col md:col-span-3 bg-gray-50 p-4 rounded-md">
        <h2 className="text-[#001931] text-[20px] font-semibold mb-4">
          Task Status
        </h2>

        {inProgressTasks.length === 0 ? (
          <p className="text-sm text-gray-500">No tasks in progress</p>
        ) : (
          inProgressTasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-3 rounded-md shadow mb-3 flex flex-col gap-2"
            >
              <span className="font-medium">{task.title}</span>
              <button
                onClick={() => {
                  toast.success('Completed!!');
                  handleCompleteTicket(task.id);
                }}
                className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 text-sm"
              >
                Complete
              </button>
            </div>
          ))
        )}

        <h3 className="text-[#001931] text-[16px] font-semibold mt-6 mb-2">
          Resolved Tasks
        </h3>
        {resolvedTickets.length === 0 ? (
          <p className="text-sm text-gray-500">No resolved tasks yet.</p>
        ) : (
          resolvedTickets.map((task) => (
            <div
              key={task.id}
              className="relative bg-white rounded-md shadow mb-2 p-3"
            >
              <div className="relative z-10 bg-green-100 p-1 rounded-md">
                <span className="text-base md:text-sm font-medium text-gray-800">
                  {task.title}
                </span>
                <div className="flex justify-between mt-2 text-green-700 font-semibold text-sm md:gap-3">
                  <span className="flex items-center gap-1">
                    <HiCheck className="text-green-700" /> Completed
                  </span>
                  <span
                    className="cursor-pointer  whitespace-nowrap"
                    onClick={() => handleRemoveResolvedTicket(task.id)}
                  >
                    Click to remove
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Ticket;
