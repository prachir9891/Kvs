import React from "react";
import { Link } from "react-router-dom";
import BlogImg1 from "../../assets/images/blog/editorial/distributor.png";
import BlogImg2 from "../../assets/images/blog/editorial/guide.png";
import BlogImg3 from "../../assets/images/blog/editorial/retail.png";
import BlogImg4 from "../../assets/images/blog/editorial/security.png";

function BlogSideBar() {
  return (
    <div className="blog-sidebar">
      <aside className="widget widget-search">
        <form className="search-form" action="#" method="post">
          <input type="search" name="s" placeholder="Search..." />
          <button type="submit">
            <i className="fal fa-search"></i>
          </button>
        </form>
      </aside>

      <aside className="widget widget-categories">
        <h3 className="widget-title">Categories</h3>
        <ul>
          <li>
            <Link to="#">EMI Security</Link>
            <span>(24)</span>
          </li>
          <li>
            <Link to="#">Locking Keys</Link>
            <span>(15)</span>
          </li>
          <li>
            <Link to="#">Distributors</Link>
            <span>(8)</span>
          </li>
          <li>
            <Link to="#">Retailers</Link>
            <span>(13)</span>
          </li>
          <li>
            <Link to="#">Payment Systems</Link>
            <span>(4)</span>
          </li>
          <li>
            <Link to="#">Financial Tech</Link>
            <span>(16)</span>
          </li>
          <li>
            <Link to="#">General</Link>
            <span>(12)</span>
          </li>
        </ul>
      </aside>

      <aside className="widget widget-trend-post">
        <h3 className="widget-title">Popular Posts</h3>

        <div className="popular-post">
          <Link to="/blogs/securing-emi-transactions">
            <img src={BlogImg1} alt="" />
          </Link>
          <h5>
            <Link to="/blogs/securing-emi-transactions">
              Securing EMI Transactions with Locking Keys
            </Link>
          </h5>
          <span>March 10, 2020</span>
        </div>

        <div className="popular-post">
          <Link to="/blogs/emi-locking-guide">
            <img src={BlogImg2} alt="" />
          </Link>
          <h5>
            <Link to="/blogs/emi-locking-guide">
              EMI Locking Keys for Distributors
            </Link>
          </h5>
          <span>Jan 14, 2020</span>
        </div>

        <div className="popular-post">
          <Link to="/blogs/retailers-benefit-emi-locking">
            <img src={BlogImg3} alt="" />
          </Link>
          <h5>
            <Link to="/blogs/retailers-benefit-emi-locking">
              Retailers and EMI Security Solutions
            </Link>
          </h5>
          <span>April 12, 2020</span>
        </div>

        <div className="popular-post">
          <Link to="/blogs/implementing-emi-locking-mechanisms">
            <img src={BlogImg4} alt="" />
          </Link>
          <h5>
            <Link to="/blogs/implementing-emi-locking-mechanisms">
              Implementing EMI Locking Mechanisms
            </Link>
          </h5>
          <span>July 4, 2020</span>
        </div>
      </aside>

      <aside className="widget">
        <h3 className="widget-title">Popular Tags</h3>
        <div className="tags">
          <Link to="#">EMI</Link>
          <Link to="#">Locking Keys</Link>
          <Link to="#">Distributors</Link>
          <Link to="#">Retailers</Link>
          <Link to="#">Security</Link>
          <Link to="#">Payments</Link>
          <Link to="#">Financial</Link>
          <Link to="#">Transactions</Link>
          <Link to="#">Protection</Link>
          <Link to="#">Systems</Link>
        </div>
      </aside>
    </div>
  );
}

export default BlogSideBar;
