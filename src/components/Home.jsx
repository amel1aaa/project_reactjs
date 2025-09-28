import React from "react";

function Home() {
  return (
    <section id="home" className="py-5 text-center bg-light">
      <div className="container">
        <h1 className="display-4">PerpustakaanKu: Buka Buku, Buka Dunia</h1>
        <p className="lead">
          Temukan dunia pengetahuan dengan cara yang menyenangkan!
        </p>
        <img
          src="https://i.pinimg.com/1200x/08/42/16/0842164dd2d3c24fcde078cddfec2bd4.jpg"
          width="800" height="400"
          alt="Home"
          className="img-fluid rounded shadow"
        />
      </div>
    </section>
  );
}

export default Home;