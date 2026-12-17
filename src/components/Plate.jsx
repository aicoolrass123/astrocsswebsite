/**
 * A plate: a photograph printed on the sheet.
 *
 * Natural colour, graded once in public/plates/ so every photograph shares
 * one look and the browser does no work.
 */
const Plate = ({
  src,
  alt = "",
  cut = false,
  screen = false,
  priority = false,
  className = "",
  imgClassName = "",
  objectPosition = "50% 50%",
}) => {
  if (cut) {
    return (
      <span className={`plate-cut ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className={`absolute inset-0 h-full w-full object-contain ${imgClassName}`}
          style={{ objectPosition }}
        />
      </span>
    );
  }

  return (
    <span className={`plate ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        style={{ objectPosition }}
      />
      {screen ? <span aria-hidden className="plate__screen" /> : null}
    </span>
  );
};

export default Plate;
