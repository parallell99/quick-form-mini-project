function Discription({ value, onChange }) {
  return (
    <div className="mb-6">
      <label 
        htmlFor="comments" 
        className="block text-sm font-medium text-start text-gray-700 mb-2"
      >
        ความคิดเห็นเกี่ยวกับหนัง
      </label>
      <textarea
        id="comments"
        value={value}
        onChange={onChange}
        rows={4}
        placeholder="กรุณาใส่ความคิดเห็นของคุณ..."
        className="
          w-full px-4 py-3 border border-gray-300 rounded-lg
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          transition-all duration-200
          hover:border-gray-400
          resize-vertical
        "
      />
    </div>
  );
}

export default Discription;
