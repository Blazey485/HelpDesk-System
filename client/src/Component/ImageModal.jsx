const ImageModal = ({ image, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white cursor-pointer"
        aria-label="Lukk"
      >
        ✕
      </button>

      <img
        src={image}
        onClick={(event) => event.stopPropagation()}
        className="max-w-full max-h-[90vh] rounded-xl object-contain shadow-2xl"
      />
    </div>
  );
};

export default ImageModal;
