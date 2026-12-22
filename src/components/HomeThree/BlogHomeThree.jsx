import React from 'react';
import { Link } from 'react-router-dom';
import BlogFour from '../../assets/images/Home.png';
import BlogFive from '../../assets/images/home2.png';
import BlogSix from '../../assets/images/home4.png';
import BlogSeven from '../../assets/images/homecommonmyth.png';

const HOMEPAGE_BLOGS = [
    {
        title: 'How EMI Locking Protects Financed Devices',
        to: '/blogs/how-emi-locking-protects-financed-devices',
        img: BlogFour,
        date: 'July 14, 2022',
    },
    {
        title: 'Inside Safe EMI Locker: Smart Device Locking Explained',
        to: '/blogs/inside-safe-emi-locker-smart-device-locking-explained',
        img: BlogFive,
        date: 'July 14, 2022',
    },
    {
        title: 'The Technology Behind EMI-Based Device Control',
        to: '/blogs/the-technology-behind-emi-based-device-control',
        img: BlogSix,
        date: 'July 14, 2022',
    },
    {
        title: 'Common Myths About EMI Locking Systems',
        to: '/blogs/common-myths-about-emi-locking-systems',
        img: BlogSeven,
        date: 'July 14, 2022',
    },
];

function BlogHomeThree() {
    return (
        <section className="appie-blog-3-area pt-90 pb-100">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="appie-section-title text-center">
                            <span className="kvs-section-eyebrow">Knowledge Base</span>
                            <h3 className="appie-title">Latest Updates &amp; Insights</h3>
                            <p>News, guides, and insights on EMI security and device protection.</p>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {HOMEPAGE_BLOGS.map((post) => (
                        <div className="col-lg-6" key={post.to}>
                            <div className="appie-blog-item-3 mt-30">
                                <div className="thumb">
                                    <Link to={post.to}>
                                        <img src={post.img} alt={post.title} />
                                    </Link>
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link to={post.to}>{post.title}</Link>
                                    </h5>
                                    <div className="meta-item">
                                        <ul>
                                            <li>
                                                <i className="fal fa-clock" /> {post.date}
                                            </li>
                                            <li>
                                                <Link to={post.to}>Read Guide →</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="col-lg-12">
                        <div className="blog-btn text-center mt-60">
                            <Link className="main-btn" to="/blogs">
                                View All Posts <i className="fal fa-arrow-right" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default BlogHomeThree;
