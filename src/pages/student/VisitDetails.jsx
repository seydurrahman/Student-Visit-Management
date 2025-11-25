import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { visitService } from "../../services/visitService";

const VisitDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [visit, setVisit] = useState(null);

  useEffect(() => {
    const visitData = visitService.getVisitById(id);
    if (visitData) {
      setVisit(visitData);
    }
  }, [id]);

  if (!visit) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Visit Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The requested visit details could not be found.
          </p>
          <Link to="/visits">
            <Button variant="primary">Back to Visits</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link
            to="/visits"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            ← Back to Visits
          </Link>
        </div>

        <Card className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👤</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Visit Details</h1>
            <p className="text-gray-600">
              Complete information about this visit
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-2">
                  Personal Information
                </h3>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm text-gray-600">Full Name:</span>
                    <p className="font-medium">{visit.studentName}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">
                      Mobile Number:
                    </span>
                    <p className="font-medium">{visit.mobile}</p>
                  </div>
                  {visit.studentId && (
                    <div>
                      <span className="text-sm text-gray-600">Student ID:</span>
                      <p className="font-medium">{visit.studentId}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-2">
                  Visit Information
                </h3>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm text-gray-600">Purpose:</span>
                    <p className="font-medium">{visit.purpose}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">
                      Ticket Number:
                    </span>
                    <p className="font-mono font-medium">{visit.ticketNo}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Visit Time:</span>
                    <p className="font-medium">
                      {new Date(visit.visitTime).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center">
                <span className="text-green-600 mr-2">✅</span>
                <p className="text-green-700 text-sm">
                  This visit has been successfully verified and registered in
                  the system.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="flex-1">
              <Button variant="primary" className="w-full">
                Register New Visit
              </Button>
            </Link>
            <Button
              variant="secondary"
              onClick={() => window.print()}
              className="flex-1"
            >
              Print Details
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default VisitDetails;
