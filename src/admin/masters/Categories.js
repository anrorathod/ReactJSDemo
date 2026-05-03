import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { FaEdit, FaTrash, FaSort, FaSortUp } from "react-icons/fa";
import "./css/CategoryList.css";
import useDebounce from "../../hooks/useDebounce";
import { useNavigate } from "react-router-dom";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 1000);

  const [sortBy, setSortBy] = useState("categoryId");
  const [isDescending, setIsDescending] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState({id: null, name: "",});

  const navigate = useNavigate();

  // 🔁 Fetch API
  useEffect(() => {
    fetchCategories();
  }, [currentPage, debouncedSearch, sortBy, isDescending]);

  const fetchCategories = async () => {
    try {
      setLoading(true);

      const response = await api.get("/Category", {
        params: {
          PageNumber: currentPage,
          PageSize: pageSize,
          Search: debouncedSearch,
          SortBy: sortBy,
          IsDescending: isDescending,
        },
      });

      setCategories(response.data.data);
      setTotalRecords(response.data.totalRecords);
    } catch (error) {
      console.error("Error fetching categories", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔽 Sorting
  const handleSort = (field) => {
    if (sortBy === field) {
      setIsDescending((prev) => !prev);
    } else {
      setSortBy(field);
      setIsDescending(false);
    }
   // setCurrentPage(1);
  };

  const renderSortIcon = (field) => {
    if (sortBy !== field) return <FaSort className="sort-icon" />;

    return (
      <FaSortUp
        className={`sort-icon ${
          isDescending ? "rotate-down" : "rotate-up"
        }`}
      />
    );
  };

  // 🗑 Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete?")) return;

    try {
      await api.delete(`/Category/${id}`);
      fetchCategories();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

const confirmDelete = async () => {
  try {
    setDeleting(true);

    await api.delete(`/Category/${selectedCategory.id}`);

    setShowDeleteModal(false);
    fetchCategories();
  } catch (error) {
    console.error("Delete failed", error);
  } finally {
    setDeleting(false);
  }
};

  // 📄 Pagination
  const totalPages = Math.ceil(totalRecords / pageSize);

  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;

    let start = Math.max(currentPage - 2, 1);
    let end = Math.min(start + maxPagesToShow - 1, totalPages);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Category List</h2>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/add-category")}
        >
          + Add Category
        </button>
      </div>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search category..."
        className="search-input"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="table-responsive">
            <table className="category-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort("categoryId")}>
                    ID {renderSortIcon("categoryId")}
                  </th>

                  <th onClick={() => handleSort("categoryName")}>
                    Name {renderSortIcon("categoryName")}
                  </th>

                  <th onClick={() => handleSort("status")}>
                    Status {renderSortIcon("status")}
                  </th>

                  <th>Image</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan="5">No Data Found</td>
                  </tr>
                ) : (
                  categories.map((cat) => (
                    <tr key={cat.categoryId}>
                      <td>{cat.categoryId}</td>
                      <td>{cat.categoryName}</td>

                      <td>
                        <span
                          className={
                            cat.status
                              ? "status active"
                              : "status inactive"
                          }
                        >
                          {cat.status ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td>
                        {cat.categoryImage ? (



                          <img
                            src={"http://demoapi.com/uploads/categories/" + cat.categoryImage}
                            alt={cat.categoryName}
                            className="category-img"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = "http://demoapi.com/uploads/images-not-found.png";
                            }}
                          />
                        ) : (
                          //"No Image"
                          <img src="http://demoapi.com/uploads/no-image.png" alt="No Image" className="category-img" />
                        )}
                      </td>

                      <td className="actions">
                        <FaEdit
                          className="icon edit"
                          onClick={() =>
                            navigate(`/edit-category/${cat.categoryId}`)
                          }
                        />

                        <FaTrash
                          className="icon delete"
                          onClick={() => {
                            setSelectedCategory({
                              id: cat.categoryId,
                              name: cat.categoryName,
                            });
                            setShowDeleteModal(true);
                          }}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* 📄 Pagination */}
          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(1)}
            >
              First
            </button>

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((p) => p - 1)
              }
            >
              Prev
            </button>

            {getPageNumbers().map((page) => (
              <button
                key={page}
                className={
                  currentPage === page ? "active-page" : ""
                }
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((p) => p + 1)
              }
            >
              Next
            </button>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(totalPages)}
            >
              Last
            </button>
          </div>
        </>
      )}

      {showDeleteModal && (
  <div className="modal-overlay">
    <div className="delete-modal">
      <h3>Delete Category</h3>
      <p>
        Are you sure you want to delete{" "}
        <strong>"{selectedCategory.name}"</strong>?
      </p>

      <div className="modal-actions">
        <button
          className="btn cancel"
          onClick={() => setShowDeleteModal(false)}
          disabled={deleting}
        >
          Cancel
        </button>

        <button
          className="btn delete"
          onClick={confirmDelete}
          disabled={deleting}
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  </div>
)}
    </div>
    
  );
}

export default Categories;