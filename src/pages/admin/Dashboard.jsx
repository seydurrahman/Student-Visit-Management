import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import Sidebar from "../../components/layout/Sidebar";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import { authService } from "../../services/authService";
import { visitService } from "../../services/visitService";

const Dashboard = () => {
  const [visits, setVisits] = useState([]);
  const [filteredVisits, setFilteredVisits] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVisit, setEditingVisit] = useState(null);

  if (!authService.isAuthenticated()) {
    return <Navigate to="/admin" replace />;
  }

  useEffect(() => {
    loadVisits();
  }, []);

  useEffect(() => {
    filterVisits();
  }, [visits, selectedDate]);

  const loadVisits = () => {
    const allVisits = visitService.getAllVisits();
    setVisits(allVisits);
  };

  const filterVisits = () => {
    if (!selectedDate) {
      setFilteredVisits(visits);
    } else {
      const filtered = visitService.getVisitsByDate(selectedDate);
      setFilteredVisits(filtered);
    }
  };

  const handleEdit = (visit) => {
    setEditingVisit(visit);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this visit?")) {
      visitService.deleteVisit(id);
      loadVisits();
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedData = {
      studentName: formData.get("studentName"),
      mobile: formData.get("mobile"),
      purpose: formData.get("purpose"),
      studentId: formData.get("studentId"),
    };

    visitService.updateVisit(editingVisit.id, updatedData);
    setIsModalOpen(false);
    setEditingVisit(null);
    loadVisits();
  };

  const handleExport = () => {
    visitService.exportToCSV(filteredVisits);
  };

  const totalVisitsToday = visitService.getVisitsByDate(
    new Date().toISOString().split("T")[0]
  ).length;

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage student visits</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-l-8 border-cyan-500 pl-8">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <span className="text-2xl">📊</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Total Visits Today
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalVisitsToday}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-l-8 border-purple-500 pl-8">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <span className="text-2xl">👥</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Total All Visits
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {visits.length}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-l-8 border-orange-500 pl-8">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <span className="text-2xl">🎫</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Showing</p>
                <p className="text-2xl font-bold text-gray-900">
                  {filteredVisits.length}
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <p className="flex items-center">Search by date: </p>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full sm:w-auto"
              />
              {/* <Button variant="secondary" onClick={() => setSelectedDate("")}>
                Clear Filter
              </Button> */}
            </div>
            <Button variant="primary" onClick={handleExport}>
              Export to CSV
            </Button>
          </div>
        </Card>

        <Table
          headers={[
            "Name",
            "Mobile",
            "Purpose",
            "Ticket No",
            "Visit Time",
            "Actions",
          ]}
        >
          {filteredVisits.map((visit) => (
            <tr key={visit.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {visit.studentName}
                  </div>
                  {visit.studentId && (
                    <div className="text-sm text-gray-500">
                      ID: {visit.studentId}
                    </div>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {visit.mobile}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {visit.purpose}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                {visit.ticketNo}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {new Date(visit.visitTime).toLocaleString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                <Button
                  variant="secondary"
                  size="small"
                  onClick={() => handleEdit(visit)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="small"
                  onClick={() => handleDelete(visit.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </Table>

        {filteredVisits.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No visits found</p>
          </div>
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingVisit(null);
          }}
          title="Edit Visit"
        >
          {editingVisit && (
            <form onSubmit={handleUpdate}>
              <Input
                label="Student Name"
                name="studentName"
                defaultValue={editingVisit.studentName}
                required
              />
              <Input
                label="Mobile"
                name="mobile"
                defaultValue={editingVisit.mobile}
                required
              />
              <Input
                label="Purpose"
                name="purpose"
                defaultValue={editingVisit.purpose}
                required
              />
              <Input
                label="Student ID (Optional)"
                name="studentId"
                defaultValue={editingVisit.studentId}
              />

              <div className="mt-6 flex justify-end space-x-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingVisit(null);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Update Visit
                </Button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default Dashboard;
