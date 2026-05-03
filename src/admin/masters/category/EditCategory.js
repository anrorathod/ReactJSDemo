import api from "../../../api/axios";
import "bootstrap/dist/css/bootstrap.min.css";

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { FaExclamationCircle } from "react-icons/fa";

function EditCategory() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [preview, setPreview] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageName, setImageName] = useState("");

  // ✅ Validation (image optional in edit)
  const validationSchema = Yup.object({
    categoryName: Yup.string()
      .required("Category name is required")
      .min(3, "Minimum 3 characters"),
    status: Yup.boolean().required("Status is required"),
    image: Yup.mixed().nullable()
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

  // ✅ Formik
  const formik = useFormik({
    initialValues: {
      categoryName: "",
      status: true,
      image: null,
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);

        const data = new FormData();
        data.append("CategoryId", id);
        data.append("CategoryName", values.categoryName);
        data.append("Status", values.status);

        // only send new image if selected
        if (values.image) {
          data.append("categoryImagePath", values.image);
        }

        await api.put(`/Category`, data);

        toast.success("Category updated successfully ✅");
        navigate("/categories");
      } catch (error) {
        console.error(error);
        toast.error("Update failed ❌");
      } finally {
        setLoading(false);
      }
    },
  });

  // ✅ Fetch category by ID
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await api.get(`/Category/${id}`);
        const data = res.data;

        formik.setValues({
          categoryName: data.categoryName,
          status: data.status,
          image: null,
        });
 
        const fileName = "http://demoapi.com/uploads/categories/" +data.categoryImage;
        setExistingImage(fileName);
        setPreview(fileName); // show existing image
        // ✅ store image name (IMPORTANT)
        setImageName(fileName);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load data");
      }
    };

    fetchCategory();
  }, [id]);

  // image change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    formik.setFieldValue("image", file);

    if (file) {
      setPreview(URL.createObjectURL(file)); // replace preview
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">

          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">

              <h3 className="text-center mb-4 fw-bold">
                Edit Category
              </h3>

              <form onSubmit={formik.handleSubmit}>

                {/* Name */}
                <div className="mb-3 position-relative">
                  <label className="form-label fw-semibold">
                    Category Name
                  </label>

                  <input
                    type="text"
                    name="categoryName"
                    className="form-control form-control-lg pe-5"
                    {...formik.getFieldProps("categoryName")}
                  />

                  {formik.touched.categoryName && formik.errors.categoryName && (
                    <div className="error-wrapper">
                      <FaExclamationCircle className="text-danger" />
                      <div className="error-tooltip-custom">
                        {formik.errors.categoryName}
                      </div>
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
                    className="form-control pe-5"
                    onChange={handleFileChange}
                  />

                  {formik.touched.image && formik.errors.image && (
                    <div className="error-wrapper">
                      <FaExclamationCircle className="text-danger" />
                      <div className="error-tooltip-custom">
                        {formik.errors.image}
                      </div>
                    </div>
                  )}
                </div>

                {/* Preview (Existing + New) */}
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
                  <label className="form-label fw-semibold">Status</label>
                  <select
                    className="form-select form-select-lg"
                    value={formik.values.status}
                    onChange={(e) =>
                      formik.setFieldValue("status", e.target.value === "true")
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
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/categories")}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Updating..." : "Update Category"}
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

export default EditCategory;