import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./routes/Home/Home";
import Chat from "./routes/Chat/Chat";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/chat" element={<Chat />} />
    </Routes>
  );
};

export default App;
