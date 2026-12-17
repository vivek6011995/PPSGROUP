const aboutImages = {
    left: ["about-1-left-1.jpg", "about-1-left-2.jpg"],
    middle: "about-1-middle.jpg",
    right: ["about-1-right-1.jpg", "about-1-right-2.jpg"],
};

const features = [
    {
        title: "Strong Market Insights",
        description: "Our team analyzes real estate trends, industry developments, and market opportunities.",
    },
    {
        title: "Verified Property Choices",
        description: "Explore exclusive and RERA-approved residential and commercial properties.",
    },
    {
        title: "Hassle-Free Buying",
        description: "Receive support with requirements, site visits, documentation, and every stage of the journey.",
    },
    {
        title: "Confident Investments",
        description: "Make rewarding property decisions with honest guidance and professional expertise.",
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
                                        <span className="logo-animation">PPS Group of Realty</span>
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
                            <h2 className="sec-title text-anime-style-2">About PPS Group</h2>
                            <p className="sec-text text-anime-style-3">
                                With over 25 years of experience in the real estate sector, PPS Group of Realty stands as a trusted name in delivering reliable, transparent, and customer-focused property solutions.
                            </p>
                            <p className="sec-text">
                                We help individuals, families, and investors find the right property across residential properties, premium apartments, luxury villas, and strategically located plots in Noida and the surrounding regions.
                            </p>
                            <p className="sec-text">
                                From property selection and site visits to documentation and final possession, our experienced team ensures a smooth, transparent, and hassle-free journey.
                            </p>
                            <p className="sec-text">
                                <strong>Our Mission:</strong> To make property buying and investing simple, secure, and rewarding through quality real estate solutions built on trust, transparency, and long-term relationships.
                            </p>
                            <p className="sec-text">
                                <strong>Our Vision:</strong> To become a leading real estate brand recognized for excellence, integrity, customer satisfaction, and innovative property solutions.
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