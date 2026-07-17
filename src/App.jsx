import { useEffect, useState } from "react";
import "./App.css";

const imageModules = import.meta.glob(
  [
    "./assets/imagenes/*.{jpg,jpeg,png,webp,avif,gif,jfif}",
    "./assets/imagenes/*.{JPG,JPEG,PNG,WEBP,AVIF,GIF,JFIF}",
  ],
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const videoModules = import.meta.glob(
  [
    "./assets/video/*.{mp4,webm,ogg,mov,m4v}",
    "./assets/video/*.{MP4,WEBM,OGG,MOV,M4V}",
  ],
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const images = Object.entries(imageModules)
  .sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB, undefined, {
      numeric: true,
      sensitivity: "base",
    }),
  )
  .map(([path, src], index) => ({
    src,
    filename: path.split("/").pop() || "",
    title: `Artesanía ${String(index + 1).padStart(2, "0")}`,
  }));

const videoUrl = Object.values(videoModules)[0] || null;

function App() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedImage =
    selectedIndex !== null ? images[selectedIndex] : null;

  const closeModal = () => {
    setSelectedIndex(null);
  };

  const showPrevious = () => {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null || currentIndex === 0) {
        return images.length - 1;
      }

      return currentIndex - 1;
    });
  };

  const showNext = () => {
    setSelectedIndex((currentIndex) => {
      if (
        currentIndex === null ||
        currentIndex === images.length - 1
      ) {
        return 0;
      }

      return currentIndex + 1;
    });
  };

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = "";
      return undefined;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <div className="page">
      <header className="hero" id="inicio">
        <nav className="navbar">
          <a className="brand" href="#inicio">
            Artesanías de mi mamá
          </a>

          <div className="nav-links">
            <a href="#video">Video</a>
            <a href="#galeria">Galería</a>
          </div>
        </nav>

        <div className="hero-content">
          <span className="hero-label">
            Trabajos elaborados a mano
          </span>

          <h1>
            Artesanías hechas con
            <span> imaginación y dedicación</span>
          </h1>

          <p>
            Una colección de figuras, decoraciones y trabajos
            artesanales creados cuidadosamente.
          </p>

          <a className="primary-button" href="#galeria">
            Ver galería
          </a>
        </div>

        <div className="hero-circle hero-circle-one" />
        <div className="hero-circle hero-circle-two" />
      </header>

      <main>
        <section className="section video-section" id="video">
          <div className="section-heading">
            <span>Proceso artesanal</span>
            <h2>Una creación hecha a mano</h2>
            <p>
              Cada pieza requiere tiempo, paciencia, creatividad y
              atención a los detalles.
            </p>
          </div>

          <div className="video-card">
            {videoUrl ? (
              <video controls preload="metadata" playsInline>
                <source src={videoUrl} />
                Tu navegador no puede reproducir este video.
              </video>
            ) : (
              <div className="empty-message">
                No se encontró ningún video dentro de
                src/assets/video.
              </div>
            )}
          </div>
        </section>

        <section className="section gallery-section" id="galeria">
          <div className="section-heading">
            <span>Nuestras creaciones</span>
            <h2>Galería de artesanías</h2>
            <p>
              Presiona cualquier fotografía para verla en tamaño
              completo.
            </p>
          </div>

          {images.length > 0 ? (
            <div className="gallery-grid">
              {images.map((image, index) => (
                <button
                  className="gallery-card"
                  type="button"
                  key={image.src}
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Abrir ${image.title}`}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    loading="lazy"
                  />

                  <div className="gallery-overlay">
                    <span>{image.title}</span>
                    <strong>Ver imagen</strong>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-message">
              No se encontraron imágenes dentro de
              src/assets/imagenes.
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <strong>Artesanías de mi mamá</strong>
        <p>Creaciones elaboradas a mano con dedicación.</p>
      </footer>

      {selectedImage && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada"
          onClick={closeModal}
        >
          <button
            className="modal-close"
            type="button"
            onClick={closeModal}
            aria-label="Cerrar"
          >
            ×
          </button>

          <button
            className="modal-arrow modal-arrow-left"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Imagen anterior"
          >
            ‹
          </button>

          <div
            className="modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
            />

            <div className="modal-information">
              <strong>{selectedImage.title}</strong>

              <span>
                {selectedIndex + 1} de {images.length}
              </span>
            </div>
          </div>

          <button
            className="modal-arrow modal-arrow-right"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Imagen siguiente"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}

export default App;