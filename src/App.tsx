import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Gallery from "@/pages/Gallery";
import { registry } from "@/registry";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Gallery />} />
        {registry.map((template) => (
          <Route
            key={template.slug}
            path={`/${template.slug}`}
            element={<template.component />}
          />
        ))}
      </Routes>
    </Router>
  );
}

export default App;
