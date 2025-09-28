import Home from "./components/Home";
import Team from "./components/Team";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <i className="fa-solid fa-book me-2"></i>
            BookStore</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#team">Team</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Home />
      <Team />
      <Contact />

      {/*Hero*/}
      <div className="container my-5">
        <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">

          <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
            <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
              Laut Bercerita: Ketika Kehidupan dan Perjuangan tak selaras
            </h1>
            <p className="lead">
              Kepada mereka yang dihilangkan dan tetap hidup selamanya.
            </p>
            <h5>Sebuah Novel karya Leila S. Chudori</h5>

            <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
              <button type="button" className="btn btn-primary btn-lg px-4 me-md-2 fw-bold">
                Buy Now
              </button>
              <button type="button" className="btn btn-outline-secondary btn-lg px-4">
                Detail
              </button>
            </div>
          </div>

          <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
            <img
              className="rounded-lg-3"
              src="https://i.pinimg.com/736x/9a/bb/61/9abb61fcf68afd124375a82dfd02ca6a.jpg"
              alt="Laut Berceita"
              width="300"
            />
          </div>
        </div>
      </div>

      {/* Product */}
      <section className="py-5 text-center container">
        <div className="row py-lg-5">
          <div className="col-lg-6 col-md-8 mx-auto">
            <h1 className="fw-light">Best Seller</h1>
            <p className="lead text-body-secondary">
              Temukan deretan buku best seller yang sudah menginspirasi jutaan orang di seluruh dunia.
            </p>
            <p>
              <a href="#" className="btn btn-primary my-2 m-2">Views</a>
              <a href="#" className="btn btn-secondary my-2">Other Book</a>
            </p>
          </div>
        </div>
      </section>

      <div className="album py-5 bg-body-tertiary">
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">

            <div className="col">
              <div className="card shadow-sm">
                <img
                  src="https://i.pinimg.com/1200x/be/2e/d0/be2ed0566916c6bffa035f29e245f7d6.jpg"
                  className="card-img-top"
                  alt="Maliboro at Midnight"
                  width="100%"
                  height="350"
                  style={{ objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>Malioboro at Midnight by Skyspiher</h5>
                  <p className="card-text">
                  Cerita berkisar pada Serana Nighita (Sera), yang menjalani hubungan jarak jauh dengan kekasihnya, Jan Ichard, seorang penyanyi terkenal. 
                  Karena kesibukan dan popularitas sang kekasih yang membuatnya jauh secara fisik dan emosional, 
                  Sera sering merasa kesepian dan tersakiti.
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="btn-group">
                      <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary">Buy</button>
                    </div>
                    <small className="text-body-secondary">9 mins</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card shadow-sm">
              <img
                  src="https://i.pinimg.com/736x/a3/4f/15/a34f15e828f17c49e98e224636f5ca84.jpg"
                  className="card-img-top"
                  alt="Hujan"
                  width="100%"
                  height="350"
                  style={{ objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>Hujan By Tere Liye</h5>
                  <p className="card-text">
                  persahabatan yang berujung cinta antara tokoh Lail dan Esok.
                   Latar waktunya adalah tahun 2042 hingga 2050.
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="btn-group">
                      <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                    </div>
                    <small className="text-body-secondary">12 mins</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card shadow-sm">
                <img
                  src="https://i.pinimg.com/736x/df/ac/94/dfac948a46806731bbaa3e05421425f5.jpg"
                  className="card-img-top"
                  alt="Bumi"
                  width="100%"
                  height="350"
                  style={{ objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>Bumi by Tere Liye</h5>
                  <p className="card-text">
                  Mengisahkan seorang remaja perempuan bernama Raib. Dikisahkan bahwa Raib bisa bertemu sosok kurus tinggi bernama Tamus.
                  Makhluk kurus dan tinggi itu muncul di dalam cermin kamar Raib. Berbagai keanehan dialami Raib hingga akhirnya dia menyadari bahwa dirinya memiliki kemampuan istimewa.
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="btn-group">
                      <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                    </div>
                    <small className="text-body-secondary">12 mins</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card shadow-sm">
                <img
                  src="https://i.pinimg.com/1200x/66/58/1f/66581f12be204dd429c05b6e9cb4e0fb.jpg"
                  className="card-img-top"
                  alt="Dompet Ayah sepatu Ibu"
                  width="100%"
                  height="350"
                  style={{ objectFit: "cover" }}
                />  
                <div className="card-body">
                  <h5>Dompet Ayah sepatu Ibu by JS. Khairen</h5>
                  <p className="card-text">
                  Ada deras keringat ayah dan banjir tangis ibu dalam langkah kakimu hari ini.
                  Dunia jahat dan kau kalah? Lihat telapak tanganmu. Ayah selalu menempa tangan itu agar tak menyerah. Ibu tak henti memapah tangan itu untu kberdoa. Bangkitlah untuk melangkah.
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="btn-group">
                      <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                    </div>
                    <small className="text-body-secondary">12 mins</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card shadow-sm">
                <img
                  src="https://i.pinimg.com/1200x/78/64/95/786495b6bbe6a0f169dd65b258e18646.jpg"
                  className="card-img-top"
                  alt="Luka Cita"
                  width="100%"
                  height="350"
                  style={{ objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>Luka Cita by Valerie Patkar</h5>
                  <p className="card-text">
                    This is another card with a bit more content to show variation
                    in card size and text length.
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="btn-group">
                      <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                    </div>
                    <small className="text-body-secondary">7 mins</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card shadow-sm">
                <img
                  src="https://i.pinimg.com/736x/c9/a7/69/c9a76992cae41e65fc6ebc4493d22a04.jpg"
                  className="card-img-top"
                  alt="Polaris Musim Dingin"
                  width="100%"
                  height="350"
                  style={{ objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>Polaris Musim Dingin by Alicia Lidwina</h5>
                  <p className="card-text">
                    This is another card with a bit more content to show variation
                    in card size and text length.
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="btn-group">
                      <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                    </div>
                    <small className="text-body-secondary">9 mins</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card shadow-sm">
                <img
                  src="https://i.pinimg.com/736x/ba/bd/8c/babd8c2dde21ac22bd99199b42f90886.jpg"
                  className="card-img-top"
                  alt="Jakarta Sebelum Pagi"
                  width="100%"
                  height="350"
                  style={{ objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>Jakarta Sebelum Pagi by Ziggy zezsyazeoviennazazabrizkie</h5>
                  <p className="card-text">
                    This is another card with a bit more content to show variation
                    in card size and text length.
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="btn-group">
                      <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                    </div>
                    <small className="text-body-secondary">10 mins</small>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container">
        <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
          <div className="col-md-4 d-flex align-items-center">
            <a href="/"
              className="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1"
              aria-label="Bootstrap">
              <i className="fa-solid fa-book fa-xl" style={{ color: "#0190fe" }}></i>
            </a>
            <span className="mb-3 mb-md-0 text-body-secondary">
              © 2025 Amelia's Company
            </span>
          </div>

          <ul className="nav col-md-4 justify-content-end list-unstyled d-flex items-center ">
            <li className="mb-3 ms-2 d-flex items-center">
              <a className="text-body-secondary d-flex align-items-center text-decoration-none"
                href="https://www.instagram.com/ameliaardhanaaa"
                aria-label="Instagram">
                <i className="fa-brands fa-square-instagram fa-xl" style={{ color: "#0190fe" }}></i>
              </a>
            </li>
            <li className="mb-3 ms-2 d-flex items-center">
              <a className="text-body-secondary d-flex align-items-center text-decoration-none"
                href="https://wa.me/6282240833119"
                target="_blank"
                aria-label="WhatsApp">
                <i className="fa-brands fa-square-whatsapp fa-xl" style={{ color: "#0190fe" }}></i>
              </a>
            </li>
          </ul>

        </footer>
      </div>

    </div>
  )
}

export default App