import React, { useEffect, useState } from 'react';
import './App.css';
import Banner from './Components/Banner';
import Ticket from './Components/Ticket';
import Footer from './Components/Footer';
import NavBar from './Components/NavBar';
import { ToastContainer } from 'react-toastify';

const fetchingIssues = async () => {
  const result = await fetch('/data.json');
  return result.json();
};

function App() {
  const [tickets, setTickets] = useState([]);
  const [resolvedCount, setResolvedCount] = useState(0);
  const [resolvedTickets, setResolvedTickets] = useState([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    fetchingIssues().then((res) => {
      const initialTickets = res.map((ticket) => ({
        ...ticket,
        status: 'Open',
      }));
      setTickets(initialTickets);
      setLoading(false);
    });
  }, []);

  const handleTicketClick = (id) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === id && ticket.status === 'Open'
          ? { ...ticket, status: 'In Progress' }
          : ticket
      )
    );
  };

  const handleComplete = (id) => {
    const ticketToComplete = tickets.find((ticket) => ticket.id === id);

    if (ticketToComplete && ticketToComplete.status === 'In Progress') {
      setResolvedCount((prevCount) => prevCount + 1);
      setResolvedTickets((prevTasks) => [...prevTasks, ticketToComplete]);
    }

    setTickets((prev) => prev.filter((ticket) => ticket.id !== id));
  };

  const handleRemoveResolved = (id) => {
    setResolvedTickets((prev) => prev.filter((task) => task.id !== id));
    setResolvedCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  return (
    <>
      <NavBar></NavBar>
      <Banner tickets={tickets} resolvedCount={resolvedCount}></Banner>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-purple-500"></div>
        </div>
      ) : (
        <Ticket
          tickets={tickets}
          resolvedTickets={resolvedTickets}
          handleTicketClick={handleTicketClick}
          handleCompleteTicket={handleComplete}
          handleRemoveResolvedTicket={handleRemoveResolved}
        ></Ticket>
      )}

      <Footer></Footer>
      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
