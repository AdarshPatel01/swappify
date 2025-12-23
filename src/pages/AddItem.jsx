import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BackgroundElements from "../components/BackgroundElements";
import LocationPicker from "../components/LocationPicker";
import { useToast } from "../contexts/ToastContext";
import { useAuth } from "../contexts/AuthContext";

export default function AddItem() {
  const [items, setItems] = useState(
    JSON.parse(localStorage.getItem("items")) || []
  );
  const [newItem, setNewItem] = useState({
    name: "",
    description: "",
    category: "Clothes",
    images: [],
    location: null,
  });
  const [imagePreviews, setImagePreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { currentUser } = useAuth();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    if (files.length === 0) return;

    // Check if total images exceed 5
    if (imagePreviews.length + files.length > 5) {
      alert('You can upload maximum 5 images');
      return;
    }

    // Validate each file
    for (let file of files) {
      if (!file.type.startsWith('image/')) {
        alert('Please select only image files');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('Each image should be less than 5MB');
        return;
      }
    }

    // Convert all images to base64
    const newImagePreviews = [];
    let processedCount = 0;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        newImagePreviews.push({
          data: reader.result,
          name: file.name
        });
        processedCount++;

        // When all files are processed, update state
        if (processedCount === files.length) {
          const updatedPreviews = [...imagePreviews, ...newImagePreviews];
          setImagePreviews(updatedPreviews);
          setNewItem({ ...newItem, images: updatedPreviews.map(img => img.data) });
        }
      };
      reader.readAsDataURL(file);
    });

    // Reset file input
    e.target.value = '';
  };

  const handleRemoveImage = (index) => {
    const updatedPreviews = imagePreviews.filter((_, i) => i !== index);
    setImagePreviews(updatedPreviews);
    setNewItem({ ...newItem, images: updatedPreviews.map(img => img.data) });
  };

  const handleLocationSelect = (locationData) => {
    setNewItem({ ...newItem, location: locationData });
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!newItem.name.trim()) {
      newErrors.name = "Item name is required";
    } else if (newItem.name.length < 3) {
      newErrors.name = "Item name must be at least 3 characters";
    }

    if (!newItem.description.trim()) {
      newErrors.description = "Description is required";
    } else if (newItem.description.length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    if (!newItem.location) {
      newErrors.location = "Location is required to post an item";
      addToast("Please allow location access to post an item", "error");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const currentUser = JSON.parse(localStorage.getItem("swapCircleCurrentUser") || "{}");
      const itemWithUser = {
        ...newItem,
        userId: currentUser.id,
        userName: currentUser.name,
        createdAt: new Date().toISOString(),
      };

      const updatedItems = [...items, itemWithUser];
      setItems(updatedItems);
      localStorage.setItem("items", JSON.stringify(updatedItems));
      
      setNewItem({ name: "", description: "", category: "Clothes", images: [], location: null });
      setImagePreviews([]);
      setErrors({});
      
      addToast("Item added successfully! Your item is now visible to the community.", "success");
      navigate("/dashboard");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-teal-50 to-purple-100 py-12 relative overflow-hidden">
      <BackgroundElements />
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-block mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg mx-auto animate-float">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent mb-2 animate-slide-up">
            Post a New Item
          </h1>
          <p className="text-gray-600">
            Share what you'd like to swap with the community
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-purple-100 animate-scale-in" style={{ animationDelay: '0.2s' }}>
          <div className="grid md:grid-cols-2 gap-0">
            {/* Form Section */}
            <div className="p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Item Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Item Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="e.g., Vintage Denim Jacket"
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    className={`w-full px-4 py-3 border ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition duration-200 outline-none`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    id="category"
                    value={newItem.category}
                    onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition duration-200 outline-none bg-white"
                  >
                    <option>Clothes</option>
                    <option>Electronics</option>
                    <option>Books</option>
                    <option>Home Goods</option>
                    <option>Skill</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    id="description"
                    placeholder="Describe your item in detail... condition, size, features, etc."
                    value={newItem.description}
                    onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                    rows="4"
                    className={`w-full px-4 py-3 border ${
                      errors.description ? "border-red-500" : "border-gray-300"
                    } rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition duration-200 outline-none resize-none`}
                  />
                  {errors.description && (
                    <p className="text-xs text-red-500 mt-1">{errors.description}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    {newItem.description.length} characters (minimum 10)
                  </p>
                </div>

                {/* Image Upload */}
                <div>
                  <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-2">
                    Upload Images (optional)
                  </label>
                  
                  {/* Upload Button */}
                  {imagePreviews.length < 5 && (
                    <div className="relative mb-3">
                      <input
                        id="image"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      <label
                        htmlFor="image"
                        className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl hover:border-teal-500 transition duration-200 cursor-pointer flex items-center justify-center gap-2 bg-gray-50 hover:bg-teal-50"
                      >
                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-gray-600 font-medium">
                          {imagePreviews.length > 0 ? 'Add more images' : 'Click to upload images'}
                        </span>
                      </label>
                    </div>
                  )}

                  {/* Image Previews Grid */}
                  {imagePreviews.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 mb-2">
                      {imagePreviews.map((img, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200">
                            <img 
                              src={img.data} 
                              alt={img.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                            title="Remove image"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                          <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1.5 truncate">
                            {img.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-gray-500 mt-1">
                    Upload up to 5 photos (Max 5MB each, JPG, PNG, GIF) - {imagePreviews.length}/5 uploaded
                  </p>
                </div>

                {/* Location Picker */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Item Location *
                  </label>
                  <LocationPicker 
                    onLocationSelect={handleLocationSelect}
                    initialLocation={newItem.location}
                  />
                  {errors.location && (
                    <p className="text-xs text-red-500 mt-2">{errors.location}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-teal-600 text-white font-semibold py-4 rounded-xl hover:from-purple-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Adding Item...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add Item to Swappify
                    </span>
                  )}
                </button>
              </form>
            </div>

            {/* Preview Section */}
            <div className="bg-gradient-to-br from-purple-100 to-teal-100 p-8 md:p-10 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Preview</h3>
              
              {/* Preview Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-purple-200">
                {/* Image Preview */}
                {imagePreviews.length > 0 ? (
                  <div className="relative h-48 w-full">
                    <img
                      src={imagePreviews[0].data}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                    {imagePreviews.length > 1 && (
                      <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                        +{imagePreviews.length - 1} more
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-purple-100 to-teal-100 flex flex-col items-center justify-center">
                    <svg className="w-16 h-16 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-gray-500 text-sm">No images yet</p>
                  </div>
                )}

                {/* Preview Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-800">
                      {newItem.name || "Item Name"}
                    </h3>
                    <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                      {newItem.category}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {newItem.description || "Your item description will appear here..."}
                  </p>
                </div>
              </div>

              {/* Tips */}
              <div className="mt-6 bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-purple-200">
                <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Tips for a great listing
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Use clear, descriptive titles</li>
                  <li>• Include item condition details</li>
                  <li>• Add high-quality images</li>
                  <li>• Be honest about any flaws</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
