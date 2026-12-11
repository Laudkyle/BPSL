import axios from "axios";

// The public website only reads content and submits the two public forms.
// Create/update/delete calls live in the admin app, not here.

const api = axios.create({
  // Same-origin: Nginx on the VPS proxies /api to the backend.
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
  timeout: 20000,
});
//test commit
// ===================== Products =====================
export const getProducts = () => api.get("/products");
export const getFeaturedProducts = () => api.get("/products/featured");

// ===================== Categories =====================
export const getCategories = () => api.get("/categories");

// ===================== Subcategories =====================
export const getSubcategories = () => api.get("/subcategories");

// ===================== Carousel =====================
export const getCarouselItems = () => api.get("/carousel");
// ===================== Awards =====================
export const getAwards = () => api.get("/awards");

// ===================== Teams =====================
export const getTeamMembers = () => api.get("/team");
export const getTeamMember = (id) => api.get(`/team/${encodeURIComponent(id)}`);
// ===================== Careers =====================
export const getCareers = () => api.get("/roles");
export const getCareer = (id) => api.get(`/roles/${encodeURIComponent(id)}`);

// ===================== Branches =====================
export const getBranches = () => api.get("/branches");
export const getRegions = () => api.get("/branches/regions");
export const getBranch = (id) => api.get(`/branches/${encodeURIComponent(id)}`);

// ===================== Notices =====================
export const getNotices = () => api.get("/notices");
export const getNotice = (id) => api.get(`/notices/${encodeURIComponent(id)}`);
export const mail = (data) => api.post("/mail", data);
export const applicationMail = (data) => api.post("/submit-application", data);
export const getCvUploadSignature = () => api.post("/uploads/cv-signature");

// ===================== Customers =====================
export const getCustomers = () => api.get("/customer-counts");
export const getCustomer = (id) => api.get("/customer-counts/latest");

// ===================== Reports =====================
export const getReports = () => api.get("/report");

// ===================== Articles =====================
export const getArticles = () => api.get("/content/articles");
export const getArticle = (id) => api.get(`/content/articles/${encodeURIComponent(id)}`);

// ===================== Blogs =====================
export const getBlogs = () => api.get("/content/blogs");
export const getBlog = (id) => api.get(`/content/blogs/${encodeURIComponent(id)}`);

// ===================== Gallery =====================
export const getGalleryItems = () => api.get("/content/gallery");
export const getAllContent = () => api.get("/content/content/all");
export const getGalleryItem = (id) => api.get(`/content/gallery/${encodeURIComponent(id)}`);
// ===================== GalleryImages =====================
export const getGalleryImages = (id) =>
  api.get(`/gallery_images?gallery_id=${encodeURIComponent(id)}`);
export const getGalleryImage = (id) => api.get(`/gallery_images/${encodeURIComponent(id)}`);

export default {
  // Products
  getProducts,
  getFeaturedProducts,

  // Categories
  getCategories,

  // Subcategories
  getSubcategories,

  // Carousel
  getCarouselItems,

  // Awards
  getAwards,
  mail,
  applicationMail,
  // customers
  getCustomers,
  getCustomer,

  // Teams
  getTeamMembers,
  getTeamMember,

  // Notices
  getNotices,
  getNotice,

  // Reprots
  getReports,

  // Articles
  getArticles,
  getArticle,

  // Blogs
  getBlogs,
  getBlog,

  // Careers
  getCareers,
  getCareer,

  //branches
  getBranches,
  getRegions,
  getBranch,

  // Gallery
  getGalleryItems,
  getGalleryItem,
  getGalleryImages,
  getGalleryImage,
  //All Content
  getAllContent,
};
