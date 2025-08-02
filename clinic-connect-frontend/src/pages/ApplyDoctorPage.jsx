// src/pages/ApplyDoctorPage.jsx
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Navbar from "@/components/layout/Navbar";
import axios from "axios";

const ApplyDoctorPage = () => {
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    experience: "",
    fees: "",
    rating: "",
    location: "",
    availableDays: "",
    timeSlots: "",
    bio: "",
    photo: null,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (const key in form) {
      formData.append(key, form[key]);
    }

    try {
      setLoading(true);
      await axios.post("https://doc-be.onrender.com/api/apply-doctor", formData);
      alert("Application submitted successfully ✅");
      setForm({
        name: "",
        specialization: "",
        experience: "",
        fees: "",
        rating: "",
        location: "",
        availableDays: "",
        timeSlots: "",
        bio: "",
        photo: null,
      });
    } catch (err) {
      console.error(err);
      alert("Error sending application ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex justify-center px-4 py-8">
        <div className="w-full max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-3xl bg-card p-6 sm:p-8 rounded-lg shadow-md">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-foreground">
            Join as Doctor
          </h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
            encType="multipart/form-data"
          >
            {[
              ["name", "Full Name"],
              ["specialization", "Specialization"],
              ["experience", "Experience (in years)"],
              ["fees", "Consultation Fees"],
              ["rating", "Rating (1-5)"],
              ["location", "Location"],
              ["availableDays", "Available Days (comma-separated)"],
              ["timeSlots", "Available Time Slots (comma-separated)"],
            ].map(([key, label]) => (
              <div key={key}>
                <Label htmlFor={key}>{label}</Label>
                <Input
                  type="text"
                  id={key}
                  name={key}
                  value={form[key]}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}

            <div>
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                name="bio"
                value={form.bio}
                onChange={handleChange}
                required
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="photo">Doctor Photo</Label>
              <Input
                type="file"
                id="photo"
                name="photo"
                accept="image/*"
                onChange={handleChange}
                required
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Submitting..." : "Submit Application"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyDoctorPage;
