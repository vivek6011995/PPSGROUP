
const stats = [
    {
        value: 25,
        suffix: "+",
        label: "Years of Business",
        icon: "/assets/img/icon/counter-icon-1-1.svg",
        animation: "fadeinleft",
        delay: ".2s",
    },
    {
        value: 600,
        suffix: "+",
        label: "Properties Sold",
        icon: "/assets/img/icon/counter-icon-1-2.svg",
        animation: "fadeinright",
        delay: ".4s",
    },
    {
        value: 1,
        suffix: "k",
        label: "5 Star Reviews",
        icon: "/assets/img/icon/counter-icon-1-3.svg",
        animation: "fadeinleft",
        delay: ".6s",
    },
    {
        value: 99,
        suffix: "%",
        label: "Happy Customers",
        icon: "/assets/img/icon/counter-icon-1-4.svg",
        animation: "fadeinright",
        delay: ".8s",
    },
];

export default function PropertyValuesSectionion() {
    return (
        <section
            className="property-values-sec-1 bg-smoke overflow-hidden"
            data-bg-src="/assets/img/bg/property-values-bg-shape.png"
        >
            <div className="shape-mockup d-none d-xxl-block" data-right="0" data-bottom="0">
                <img src="/assets/img/property-values/propery-values-right-man.png" alt="" />
            </div>
            <div className="container">
                <div className="row justify-content-center align-items-center">
                    <div className="col-lg-6">
                        <div className="property-values-1-video">
                            <a
                                href="https://www.youtube.com/watch?v=_sI_Ps7JSEk"
                                className="play-btn popup-video"
                                aria-label="Play property values video"
                            >
                                <i className="fa-sharp fa-solid fa-play" aria-hidden="true"></i>
                            </a>
                            <div className="video-thumb">
                                <img src="/assets/img/property-values/property-values-1-1.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="property-values-1-content space">
                            <div className="title-area text-left">
                                <p className="sub-title text-anime-style-1">
                                    <span className="double-line"></span> Property Values
                                </p>
                                <h2 className="sec-title text-anime-style-2">
                                    Market Your<br />Property with Pillar
                                </h2>
                            </div>
                            <div className="property-values-1-counter-wrapper">
                                {stats.map((stat) => (
                                    <div
                                        className={`property-values-1-counter ${stat.animation} wow`}
                                        data-wow-delay={stat.delay}
                                        key={stat.label}
                                    >
                                        <div className="icon">
                                            <img src={stat.icon} alt="" />
                                        </div>
                                        <h2 className="counter">
                                            <span className="counter-number">{stat.value}</span> {stat.suffix}
                                        </h2>
                                        <span>{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}