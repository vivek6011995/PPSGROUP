const aboutImages = {
    left: ["about-1-left-1.jpg", "about-1-left-2.jpg"],
    middle: "about-1-middle.jpg",
    right: ["about-1-right-1.jpg", "about-1-right-2.jpg"],
};

const features = [
    {
        title: "Property Buying Support",
        description: "Compare apartments, builder flats, plots, and other property options.",
    },
    {
        title: "Rentals and Resale",
        description: "Get practical help when searching for a flat or planning a resale.",
    },
    {
        title: "Interior Design",
        description: "Explore design guidance for making your flat work better for you.",
    },
    {
        title: "Personal Guidance",
        description: "Clear, personal support from the first conversation onward.",
    },
];

export default function AboutSection() {
  return (
    <section className="about-1-wrapper space overflow-hidden" id="about-sec">
            <div className="shape-mockup" data-bottom="0" data-left="0">
                <img src="/assets/img/icon/about-2-shape.png" alt="" />
            </div>
            <div className="shape-mockup spin d-none d-lg-block" data-bottom="11%" data-left="5%">
                <img src="/assets/img/icon/circle-start.png" alt="" />
            </div>
            <div className="container">
                <div className="row gy-40 gx-70 justify-content-center">
                    <div className="col-xl-7">
                        <div className="img-box1 about-1 fadeinup wow" data-wow-duration="1.5s" data-wow-delay="0.3s">
                            <div className="about-logo-wrap-2">
                                <div className="logo-icon-wrap">
                                    <div className="logo-icon">
                                        <img src="/assets/img/icon/logo-circle-icon.png" alt="" />
                                    </div>
                                    <div className="logo-icon-wrap__text">
                                        <span className="logo-animation">PPS Group of Reality</span>
                                    </div>
                                </div>
                            </div>
                            <div className="about-left">
                                {aboutImages.left.map((image, index) => (
                                    <div className={`img-box${index === 1 ? " small" : ""}`} key={image}>
                                        <img src={`/assets/img/about/${image}`} alt="PPS property" />
                                    </div>
                                ))}
                            </div>
                            <div className="about-middle">
                                <img className="tilt-active" src={`/assets/img/about/${aboutImages.middle}`} alt="PPS property" />
                            </div>
                            <div className="about-right">
                                {aboutImages.right.map((image, index) => (
                                    <div className={`img-box ${index === 0 ? "small" : "big"}`} key={image}>
                                        <img src={`/assets/img/about/${image}`} alt="PPS property" />
                                    </div>
                                ))}
                            </div>
            </div>
                    </div>
                    <div className="col-xl-5">
                        <div className="title-area text-left mb-50">
                            <p className="sub-title text-anime-style-1"><span className="double-line" /> About Us</p>
                            <h2 className="sec-title text-anime-style-2">Property Guidance for Your Next Move</h2>
                            <p className="sec-text text-anime-style-3">
                                With over 25 years of experience in real estate, PPS Group of Reality helps people explore property options and plan their next move.
                            </p>
                            <p className="sec-text">
                                Our listings include apartments, builder flats, land and plots, townhouses, penthouses, cottages, Kawasaki properties, and industrial spaces.
                            </p>
                            <p className="sec-text">
                                Whether you are buying a flat, looking for a rental, considering a resale, or planning an interior design project, our team can help you understand your options and next steps.
                            </p>
                        </div>
                        <div className="row gy-30 gx-60 mb-4">
                            {features.map((feature, index) => (
                                <div
                                    className="col-lg-6 col-md-6 fadeinup wow"
                                    data-wow-delay={`.${(index + 1) * 2}s`}
                                    key={feature.title}
                                >
                                    <div className="about-1-item">
                                        <div className="icon">
                                            <img src={`/assets/img/icon/about-1-${index + 1}.svg`} alt="" />
                                        </div>
                                        <div className="content">
                                            <h3 className="box-title">{feature.title}</h3>
                                            <p className="box-text">{feature.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
        </div>
            </div>
    </section>
  );
}