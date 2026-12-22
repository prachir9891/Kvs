import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, MessageCircle } from 'lucide-react';
import distributorImage from '../../assets/images/blog/editorial/distributor.png';
import retailImage from '../../assets/images/blog/editorial/retail.png';
import securityImage from '../../assets/images/blog/editorial/security.png';
import guideImage from '../../assets/images/blog/editorial/guide.png';
import practicesImage from '../../assets/images/blog/editorial/practices.png';
import advancedImage from '../../assets/images/blog/editorial/advanced.png';
import paymentImage from '../../assets/images/blog/editorial/payment.png';
import integrationImage from '../../assets/images/blog/editorial/integration.png';

const articles = [
    {
        title: 'Securing EMI Transactions with Locking Keys for Distributors',
        path: '/blogs/securing-emi-transactions',
        image: distributorImage,
    },
    {
        title: 'How Retailers Can Benefit from EMI Locking Keys',
        path: '/blogs/retailers-benefit-emi-locking',
        image: retailImage,
    },
    {
        title: 'Implementing EMI Locking Mechanisms for Secure Payments',
        path: '/blogs/implementing-emi-locking-mechanisms',
        image: securityImage,
    },
    {
        title: 'EMI Locking Keys: A Guide for Distributors and Retailers',
        path: '/blogs/emi-locking-guide',
        image: guideImage,
    },
    {
        title: 'Best Practices for EMI Locking Keys in Retail',
        path: '/blogs/best-practices-emi-locking',
        image: practicesImage,
    },
    {
        title: 'Advanced EMI Locking Features for Distributors',
        path: '/blogs/advanced-emi-locking-features',
        image: advancedImage,
    },
    {
        title: 'EMI Locking Keys: Ensuring Payment Security',
        path: '/blogs/emi-locking-payment-security',
        image: paymentImage,
    },
    {
        title: 'Integrating EMI Locking Keys into Retail Systems',
        path: '/blogs/integrating-emi-locking-keys',
        image: integrationImage,
    },
];

function Blogs() {
    return (
        <>
            <div className="row">
                {articles.map(({ title, path, image }, index) => (
                    <div className="col-lg-6" key={path}>
                        <article className="post-item-1">
                            <Link to={path} className="recovery-blog-card-link" aria-labelledby={`blog-title-${index}`}>
                                <div className="recovery-blog-art">
                                    <img src={image} alt="" width={960} height={640} loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
                                </div>
                                <div className="b-post-details">
                                    <div className="bp-meta">
                                        <span><CalendarDays size={14} aria-hidden="true" /><time dateTime="2020-04-22">April 22, 2020</time></span>
                                        <span><MessageCircle size={14} aria-hidden="true" />6 Comments</span>
                                    </div>
                                    <h3 id={`blog-title-${index}`}>{title}</h3>
                                    <span className="read-more">Read More <ArrowUpRight size={19} aria-hidden="true" /></span>
                                </div>
                            </Link>
                        </article>
                    </div>
                ))}
            </div>
            <div className="row">
                <div className="col-lg-12">
                    <div className="bisylms-pagination">
                        <span className="current">01</span>
                        <a href="#">02</a>
                        <a className="next" href="#">
                            next<i className="fal fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Blogs;
