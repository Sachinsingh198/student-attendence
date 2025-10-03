"use client";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import GlobalApi from "@/app/_services/GlobalApi";

function AddNewStudent() {
  const [open, setOpen] = useState(false);
  const [grades, setGrades] = useState([]);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  useEffect(() => {
    const gradeList = Array.from({ length: 13 }, (_, i) => `${i + 1}`);
    setGrades(gradeList);
  }, []);

  const onSubmit = async (data) => {
    try {
      await GlobalApi.AddStudent(data);
      toast.success("Student added successfully!");
      reset();
      setOpen(false);
      router.refresh();
    } catch (error) {
      toast.error("Failed to add student.");
      console.error("Error adding student:", error);
    }
  };

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="bg-indigo-600 text-white font-medium py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 hover:scale-105 cursor-pointer transition-transform duration-300"
      >
        + Add New Student
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-gray-800">
              Add New Student
            </DialogTitle>
            <DialogDescription>
              Fill in the details below to add a new student.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <Input
                placeholder="Eg. John Carry"
                {...register("name", { required: true })}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">Name is required</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Grade</label>
              <select
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                {...register("grade", { required: true })}
              >
                <option value="">Select a grade</option>
                {grades.map((grade, index) => (
                  <option key={index} value={grade}>{`Grade ${grade}`}</option>
                ))}
              </select>
              {errors.grade && <p className="text-red-500 text-sm mt-1">Grade is required</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
              <Input
                type="number"
                placeholder="9876543210"
                {...register("contact", {
                  required: true,
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Enter a valid 10-digit number",
                  },
                })}
              />
              {errors.contact && <p className="text-red-500 text-sm mt-1">{errors.contact.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <Input
                placeholder="525 N Tryon Street, NC"
                {...register("address", { required: true })}
              />
              {errors.address && <p className="text-red-500 text-sm mt-1">Address is required</p>}
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                onClick={() => {
                  reset();
                  setOpen(false);
                }}
                variant="ghost"
                className="bg-gray-100 text-gray-700 hover:bg-gray-200 transition px-4 py-2 rounded-md"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-indigo-600 text-white font-medium px-4 py-2 rounded-md hover:bg-indigo-700 transition"
              >
                Save
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default AddNewStudent;
