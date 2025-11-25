import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { otpService } from "../../services/otpService";

const VisitForm = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    mobile: "",
    purpose: "",
    dist_city: "",
    degree: "",
    ieltsScore: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      localStorage.setItem("tempVisitData", JSON.stringify(formData));
      otpService.generateOTP(formData.mobile);
      navigate("/verify-otp");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-scree py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Student Visit Registration
          </h1>
          <p className="text-xl text-gray-600">
            Register your visit to our campus
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit}>
            <Input
              label="Full Name *"
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />

            <Input
              label="Contact Number *"
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
              placeholder="Enter your mobile number"
              pattern="[0-9]{11}"
              title="Please enter a valid 11-digit mobile number"
            />

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Purpose of Visit *
              </label>
              <select
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">-Select-</option>
                <option value="Admission Inquiry">Admission Inquiry</option>
                <option value="Library Access">Library Access</option>
                <option value="Meeting Faculty">Meeting Faculty</option>
                <option value="Campus Tour">Campus Tour</option>
                <option value="Event Participation">Event Participation</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <Input
              label="Where from? (Dist/City)"
              type="text"
              name="dist_city"
              value={formData.dist_city}
              onChange={handleChange}
              placeholder="Enter District or City"
            />

            <Input
              label="Last Degree"
              type="text"
              name="degree"
              value={formData.degree}
              onChange={handleChange}
              placeholder="Enter Last Degree"
            />

            <Input
              label="IELTS Score"
              type="text"
              name="ieltsScore"
              value={formData.ieltsScore}
              onChange={handleChange}
              placeholder="Enter IELTS Score"
            />

            <Button
              type="submit"
              variant="primary"
              size="large"
              loading={loading}
              className="w-full"
            >
              Generate OTP & Continue
            </Button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">
              💡 After submitting, you'll receive an OTP on your mobile number
              for verification.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default VisitForm;
