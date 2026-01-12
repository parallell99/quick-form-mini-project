import { useState } from "react";
import FormField from "./FormField";
import MoviesList from "./MoviesList";
import Discription from "./Discription";
import { movies } from "../constants/Movies";

function MoviesForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    selectedMovieId: null,
    comments: "",
    date: "",
    endDate: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field) => (e) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleMovieSelect = (movieId) => {
    setFormData((prev) => ({
      ...prev,
      selectedMovieId: movieId,
    }));
    if (errors.selectedMovieId) {
      setErrors((prev) => ({
        ...prev,
        selectedMovieId: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "โปรดใส่ชื่อของคุณ";
    }

    if (!formData.email.trim()) {
      newErrors.email = "โปรดใส่อีเมลของคุณ";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "โปรดใส่อีเมลของคุณ";
    }

    if (!formData.selectedMovieId) {
      newErrors.selectedMovieId = "กรุณาเลือกหนังที่คุณชอบ";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log("Form submitted:", formData);
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      selectedMovieId: null,
      comments: "",
    });
    setErrors({});
    setIsSubmitted(false);
  };

  const formHeader = (
    
    <h1 className="text-3xl font-semibold text-white mb-8 text-start w-full h-15 pt-3 px-3 bg-gradient-to-r from-purple-500 to-blue-500">
      Movie Survey
    </h1>
  );

  if (isSubmitted) {
    const selectedMovie = movies.find(
      (movie) => movie.id === formData.selectedMovieId
    );

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 text-start">
        <div className="max-w-100 mx-auto">
          <div className="bg-white rounded-xl shadow-lg h-120">
            {formHeader}
            <div className="bg-[#f0fdf4] rounded-lg p-4 border border-green-200 m-4">
            <div className="text-center mb-6 flex flex-row justify-start items-center gap-2 ">
              <div className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-green-100 ">
                <svg
                  className="w-8 h-8 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <h1 className="text-2xl font-semibold text-green-600">
                ส่งแบบสำรวจสำเร็จ!
              </h1>
            </div>
            
              <div className="space-y-4 mb-6 flex flex-col justify-start ">
                <div className="grid grid-cols-3 gap-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ชื่อ:
                  </label>
                  <p className="text-gray-900">{formData.name || "-"}</p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    อีเมล:
                  </label>
                  <p className="text-gray-900">{formData.email || "-"}</p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    หนังที่เลือก:
                  </label>
                  <p className="text-purple-600 font-sm">
                    {selectedMovie ? selectedMovie.title : "-"}
                  </p>
                </div>

                <div className="flex flex-col text-start">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ความคิดเห็น:
                  </label>
                  <div className="p-3 border border-gray-300 rounded-lg bg-gray-50 min-h-[60px]">
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {formData.comments || "-"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="
                w-93 h-10 mx-auto px-6 py-3 bg-gray-800 text-white rounded-lg
                font-medium flex items-center justify-center gap-2
                hover:bg-gray-900 active:bg-gray-950
                
              "
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              ทำแบบสำรวจใหม่
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 text-start">
      <div className="max-w-100 mx-auto">
      {formHeader}
        <div className="bg-white rounded-xl shadow-lg  px-8 h-full">
          

          <form onSubmit={handleSubmit} noValidate>
            <FormField
              id="name"
              label="ชื่อ"
              type="text"
              value={formData.name}
              onChange={handleInputChange("name")}
              required
              placeholder="กรุณากรอกชื่อของคุณ"
              error={errors.name}
            />

            <FormField
              id="email"
              label="อีเมล"
              type="email"
              value={formData.email}
              onChange={handleInputChange("email")}
              required
              placeholder="example@email.com"
              error={errors.email}
            />

            <MoviesList
              selectedMovieId={formData.selectedMovieId}
              onMovieSelect={handleMovieSelect}
              error={errors.selectedMovieId}
            />
            {errors.selectedMovieId && (
              <p className="text-sm text-red-500 mb-4 -mt-2">
                {errors.selectedMovieId}
              </p>
            )}

            <Discription
              value={formData.comments}
              onChange={handleInputChange("comments")}
            />

            <div className="flex flex-between gap-4 mt-8 ">
              <button
                type="button"
                onClick={handleReset}
                className="
                  flex-1 px-6 py-3 border-2 border-gray-300 rounded-lg
                  font-medium text-gray-700
                  hover:bg-gray-50 hover:border-gray-400
                  active:bg-gray-100
                  transition-all duration-200
                "
              >
                รีเซ็ต
              </button>
              <button
                type="submit"
                className="
                  flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg
                  font-medium
                  hover:bg-blue-700 active:bg-blue-800
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                  transition-all duration-200
                  shadow-md hover:shadow-lg
                "
              >
                ส่งแบบสำรวจ
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MoviesForm;
