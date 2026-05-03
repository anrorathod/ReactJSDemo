
import api from "../../../api/axios"; 
import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { FaExclamationCircle } from "react-icons/fa";
import "./AddCategory.css";
import { Tooltip } from "bootstrap";

function AddCategory() {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  
  // ✅ Validation Schema
  const validationSchema = Yup.object({
    categoryName: Yup.string()
      .required("Category name is required")
      .min(3, "Minimum 3 characters"),
    status: Yup.boolean().required("Status is required"),
    categoryImagePath: Yup.mixed()
      .required("Image is required")
      .test(
        "fileSize",
        "File too large (max 2MB)",
        (value) => !value || value.size <= 2 * 1024 * 1024
      )
      .test(
        "fileType",
        "Unsupported format",
        (value) =>
          !value ||
          ["image/jpeg", "image/png", "image/jpg"].includes(value.type)
      ),
  });

  // ✅ Formik Setup
  const formik = useFormik({
    initialValues: {
      categoryName: "",
      status: true,
      categoryImagePath: null,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);

        const data = new FormData();
        data.append("CategoryName", values.categoryName);
        data.append("Status", values.status);
        data.append("categoryImagePath", values.categoryImagePath);

        await api.post("/Category", data);

        toast.success("Category added successfully ✅");
        navigate("/categories");
      } catch (error) {
        console.error(error);
        toast.error("Failed to add category ❌");
      } finally {
        setLoading(false);
      }
    },
  });

  // Image handler
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    formik.setFieldValue("categoryImagePath", file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-sm-12">

          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">

              <h3 className="text-center mb-4 fw-bold">
                Add New Category
              </h3>

              <form onSubmit={formik.handleSubmit}>

                {/* Category Name */}
                <div className="mb-3 position-relative">
                    <label className="form-label fw-semibold">
                        Category Name
                    </label>

                    <input
                        type="text"
                        name="categoryName"
                        className={`form-control form-control-lg pe-5 ${
                        formik.touched.categoryName && formik.errors.categoryName
                            ? "is-invalid"
                            : ""
                        }`}
                        placeholder="Enter category name"
                        {...formik.getFieldProps("categoryName")}
                    />

                    {/* ❗ Error Icon with Tooltip */}
                    {formik.touched.categoryName && formik.errors.categoryName && (
                        <div className="error-icon">
                        <FaExclamationCircle />
                        <span className="error-tooltip">
                            {formik.errors.categoryName}
                        </span>
                        </div>
                    )}
                    </div>

                {/* Image */}
                <div className="mb-3 position-relative">
                    <label className="form-label fw-semibold">
                        Category Image
                    </label>

                    <input
                        type="file"
                        className={`form-control pe-5 ${
                        formik.touched.categoryImagePath && formik.errors.categoryImagePath ? "is-invalid" : ""
                        }`}
                        onChange={handleFileChange}
                    />

                    {formik.touched.categoryImagePath && formik.errors.categoryImagePath && (
                        <div className="error-icon">
                        <FaExclamationCircle />
                        <span className="error-tooltip">
                            {formik.errors.categoryImagePath}
                        </span>
                        </div>
                    )}
                    </div>

                {/* Preview */}
                {preview && (
                  <div className="text-center mb-3">
                    <img
                      src={preview}
                      alt="preview"
                      className="img-fluid rounded shadow"
                      style={{ maxHeight: "150px" }}
                    />
                  </div>
                )}

                {/* Status */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Status
                  </label>
                  <select
                    name="status"
                    className="form-select form-select-lg"
                    value={formik.values.status}
                    onChange={(e) =>
                      formik.setFieldValue(
                        "status",
                        e.target.value === "true"
                      )
                    }
                  >
                    <option value={true}>Active</option>
                    <option value={false}>Inactive</option>
                  </select>
                </div>

                {/* Buttons */}
                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={() => navigate("/categories")}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={loading}
                  >
                    {loading ? "Saving..." : "Save Category"}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AddCategory;