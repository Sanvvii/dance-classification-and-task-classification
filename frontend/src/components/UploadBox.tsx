const UploadBox = ({ onSelect }: any) => {
  return (
    <input
      type="file"
      accept="image/*"
      onChange={(e) => e.target.files && onSelect(e.target.files[0])}
    />
  );
};

export default UploadBox;
