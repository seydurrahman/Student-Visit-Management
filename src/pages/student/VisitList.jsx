import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import { visitService } from "../../services/visitService";
import Button from '../../components/ui/Button';


const VisitList = () => {
  const [visits, setVisits] = useState([]);
  const [filteredVisits, setFilteredVisits] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadVisits();
  }, []);

  useEffect(() => {
    filterVisits();
  }, [visits, searchTerm]);

  const loadVisits = () => {
    const allVisits = visitService.getAllVisits();
    setVisits(allVisits);
  };

  const filterVisits = () => {
    if (!searchTerm) {
      setFilteredVisits(visits);
    } else {
      const filtered = visits.filter(
        (visit) =>
          visit.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          visit.mobile.includes(searchTerm) ||
          visit.ticketNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          visit.purpose.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredVisits(filtered);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Student Visits
          </h1>
          <p className="text-xl text-gray-600">
            View all registered student visits
          </p>
        </div>

        <Card className="p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex-1 max-w-md">
              <Input
                type="text"
                placeholder="Search by name, mobile, ticket no, or purpose..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Link to="/">
              <Button variant="primary">New Visit Registration</Button>
            </Link>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVisits.map((visit) => (
            <Card
              key={visit.id}
              className="p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {visit.studentName}
                </h3>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                  Verified
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Mobile:</span>
                  <span className="text-sm font-medium">{visit.mobile}</span>
                </div>
                {visit.studentId && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Student ID:</span>
                    <span className="text-sm font-medium">
                      {visit.studentId}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Purpose:</span>
                  <span className="text-sm font-medium">{visit.purpose}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Ticket No:</span>
                  <span className="text-sm font-mono font-medium">
                    {visit.ticketNo}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Visit Time:</span>
                  <span className="text-sm font-medium">
                    {new Date(visit.visitTime).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <Link
                to={`/visit/${visit.id}`}
                className="block w-full text-center bg-primary-50 text-primary-600 hover:bg-primary-100 py-2 px-4 rounded-lg transition-colors font-medium"
              >
                View Details
              </Link>
            </Card>
          ))}
        </div>

        {filteredVisits.length === 0 && (
          <Card className="p-12 text-center">
            <div className="text-gray-500 mb-4">
              <span className="text-6xl">📭</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No visits found
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm
                ? "No visits match your search criteria."
                : "No visits have been registered yet."}
            </p>
            <Link to="/">
              <Button variant="primary">Register First Visit</Button>
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
};

export default VisitList;
