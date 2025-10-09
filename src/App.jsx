import axios from "axios";
import { useState, useEffect } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [enquiries, setEnquiries] = useState([]);

  // ✅ Live backend base URL
  const BASE_URL = "https://crud-backend-yjhx.onrender.com/enquiry/api";

  // ✅ Fetch all enquiries from backend
  const fetchEnquiries = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/users-get`);
      setEnquiries(res.data);
    } catch (err) {
      console.error("❌ Error fetching enquiries:", err);
    }
  };

  // ✅ Run once on component mount
  useEffect(() => {
    fetchEnquiries();
  }, []);

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${BASE_URL}/users-insert`, formData);
      console.log("✅ Data sent successfully:", res.data);

      // Reset form
      setFormData({ name: "", email: "", phone: "", message: "" });

      // Refresh table after saving
      fetchEnquiries();
    } catch (err) {
      console.error("❌ Error sending data:", err);
    }
  };

  // ✅ Handle delete
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${BASE_URL}/userDelete/${id}`);
      console.log("✅ Data deleted successfully:", res.data);
      fetchEnquiries(); // refresh table
    } catch (err) {
      console.error("❌ Error deleting data:", err);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-100">
      <h1 className="text-3xl font-bold text-center py-4 bg-white shadow">
        User Enquiry
      </h1>

      <div className="flex flex-1">
        {/* Left - Form */}
        <div className="w-1/3 bg-white shadow-md p-6 overflow-auto">
          <h2 className="text-xl font-semibold mb-4">Enquiry Form</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
              required
            />
            <input
              type="text"
              name="phone"
              placeholder="Enter Your Phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
              required
            />
            <textarea
              name="message"
              placeholder="Message..."
              value={formData.message}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
              rows="3"
              required
            />
            <button
              type="submit"
              className="bg-teal-700 hover:bg-teal-800 text-white w-full py-2 rounded-lg"
            >
              Save
            </button>
          </form>
        </div>

        {/* Right - Table */}
        <div className="w-2/3 bg-white shadow-md p-6 overflow-auto">
          <h2 className="text-xl font-semibold mb-4">Enquiry List</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">SR NO</th>
                <th className="border p-2">NAME</th>
                <th className="border p-2">EMAIL</th>
                <th className="border p-2">PHONE</th>
                <th className="border p-2">MESSAGE</th>
                <th className="border p-2">Delete</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.length === 0 ? (
                <tr className="text-center">
                  <td colSpan="6" className="text-gray-500 p-4">
                    No Enquiries Found
                  </td>
                </tr>
              ) : (
                enquiries.map((enq, index) => (
                  <tr key={enq._id} className="text-center">
                    <td className="border p-2">{index + 1}</td>
                    <td className="border p-2">{enq.name}</td>
                    <td className="border p-2">{enq.email}</td>
                    <td className="border p-2">{enq.phone}</td>
                    <td className="border p-2">{enq.message}</td>
                    <td className="border p-2">
                      <button
                        onClick={() => handleDelete(enq._id)}
                        className="bg-red-500 hover:bg-red-600 text-white py-1 px-2 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
