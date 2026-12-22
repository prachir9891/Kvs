import React, { useRef, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import "yet-another-react-lightbox/styles.css";
import showCaseOne from '../../assets/images/rajesh.png';
import showCaseTwo from '../../assets/images/mykeys.png';
import showCaseThree from '../../assets/images/amit.png';
import showCaseFour from '../../assets/images/support.png';
import showCaseFive from '../../assets/images/Body (5) (1).png';
import Lightbox from "yet-another-react-lightbox";

const SHOWCASE_SLIDES = [
    { src: showCaseOne, label: 'Retailer Dashboard & Daily EMI Metrics' },
    { src: showCaseTwo, label: 'EMI Locking Key Wallet' },
    { src: showCaseThree, label: 'Partner Profile & Wallet Balance' },
    { src: showCaseFour, label: '24/7 Retailer Support Center' },
    { src: showCaseFive, label: 'Customer Device Lock Controls' },
];

function ShowCaseHomeThree() {
    const [open, setOpen] = useState(false);
    const [photoIndex, setIndex] = useState(0);
    const popupHandler = (value) => {
        setIndex(value);
        setOpen(!open);
    };
    const sliderRef = useRef();

    const settings = {
        autoplay: true,
        arrows: false,
        dots: true,
        slidesToShow: 4,
        responsive: [
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    return (
        <>
            <section className="appie-showcase-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="appie-section-title text-center">
                                <span className="kvs-section-eyebrow">Live App Experience</span>
                                <h3 className="appie-title">Inside the KVS Solutions App</h3>
                                <p>
                                    Explore how retailers and distributors manage locking keys, monitor customer EMIs, and resolve support tickets in real time.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row appie-showcase-slider">
                        <div className="col-lg-12">
                            <Slider ref={sliderRef} {...settings}>
                                {SHOWCASE_SLIDES.map((slide, idx) => (
                                    <div key={slide.label} onClick={() => popupHandler(idx)}>
                                        <div className="appie-showcase-item mt-30">
                                            <a className="appie-image-popup" href="#showcase" onClick={(e) => e.preventDefault()}>
                                                <img src={slide.src} alt={slide.label} />
                                            </a>
                                            <div className="kvs-showcase-caption">
                                                <span>{slide.label}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </div>
                </div>
            </section>
            <Lightbox
                index={photoIndex}
                open={open}
                close={() => setOpen(false)}
                slides={SHOWCASE_SLIDES.map((s) => ({ src: s.src }))}
            />
        </>
    );
}

export default ShowCaseHomeThree;
